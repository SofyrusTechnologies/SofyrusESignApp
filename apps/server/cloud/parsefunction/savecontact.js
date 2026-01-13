import { parseJwt } from '../../Utils.js';
import jwt from 'jsonwebtoken';

export default async function savecontact(request) {
  const name = request?.params?.name;
  const phone = request?.params?.phone;
  const email = request?.params?.email;
  const tenantId = request?.params?.tenantId;
  const jwttoken = request?.headers.jwttoken;
  const userDetails = request?.params?.userDetails;
  const subscription = request?.params?.subscription;

  if (request.user) {
    const currentUser = request?.user;
    const currentUserPtr = { __type: 'Pointer', className: '_User', objectId: currentUser?.id };
    const query = new Parse.Query('contracts_Contactbook');
    query.equalTo('CreatedBy', currentUserPtr);
    query.notEqualTo('IsDeleted', true);
    query.equalTo('Email', email);
    const res = request.user.getSessionToken()
      ? await query.first({ sessionToken: request?.user?.getSessionToken() })
      : await query.first({ useMasterKey: true });
    if (!res) {
      const contactQuery = new Parse.Object('contracts_Contactbook');
      contactQuery.set('Name', name);
      if (phone) {
        contactQuery.set('Phone', phone);
      }
      contactQuery.set('Email', email);
      contactQuery.set('UserRole', 'contracts_Guest');
      contactQuery.set('IsDeleted', false);
      if (tenantId) {
        contactQuery.set('TenantId', {
          __type: 'Pointer',
          className: 'partners_Tenant',
          objectId: tenantId,
        });
      }

      try {
        const _users = Parse.Object.extend('User');
        const _user = new _users();
        _user.set('name', name);
        _user.set('username', email);
        _user.set('email', email);
        _user.set('password', 'AccrePro@12');
        if (phone) {
          _user.set('phone', phone);
        }

        const user = await _user.save();
        if (user) {
          contactQuery.set('CreatedBy', currentUserPtr);
          contactQuery.set('UserId', user);
          const acl = new Parse.ACL();
          acl.setReadAccess(user.id, true);
          acl.setWriteAccess(user.id, true);
          acl.setReadAccess(currentUser.id, true);
          acl.setWriteAccess(currentUser.id, true);
          contactQuery.setACL(acl);

          const res = await contactQuery.save();
          const parseData = JSON.parse(JSON.stringify(res));
          try {
            const extClass = userDetails.role.split('_')[0];
            const extQuery = new Parse.Query(extClass + '_Users');
            extQuery.equalTo('UserId', {
              __type: 'Pointer',
              className: '_User',
              objectId: user.id,
            });
            const extUser = await extQuery.first({ useMasterKey: true });
            if (extUser) {
              return { message: 'User already exist' };
            } else {
              // console.log("role ", role);
              const partnerCls = Parse.Object.extend('partners_Tenant');
              const partnerQuery = new partnerCls();
              partnerQuery.set('UserId', {
                __type: 'Pointer',
                className: '_User',
                objectId: user.id,
              });

              if (userDetails?.phone) {
                partnerQuery.set('ContactNumber', phone);
              }
              partnerQuery.set('TenantName', userDetails.company);
              partnerQuery.set('EmailAddress', email);
              partnerQuery.set('IsActive', true);
              partnerQuery.set('CreatedBy', {
                __type: 'Pointer',
                className: '_User',
                objectId: user.id,
              });
              if (userDetails && userDetails.pincode) {
                partnerQuery.set('PinCode', userDetails.pincode);
              }
              if (userDetails && userDetails.country) {
                partnerQuery.set('Country', userDetails.country);
              }
              if (userDetails && userDetails.state) {
                partnerQuery.set('State', userDetails.state);
              }
              if (userDetails && userDetails.city) {
                partnerQuery.set('City', userDetails.city);
              }
              if (userDetails && userDetails.address) {
                partnerQuery.set('Address', userDetails.address);
              }
              const tenantRes = await partnerQuery.save(null, { useMasterKey: true });
              const extCls = Parse.Object.extend(extClass + '_Users');
              const newObj = new extCls();
              newObj.set('UserId', {
                __type: 'Pointer',
                className: '_User',
                objectId: user.id,
              });
              newObj.set('UserRole', userDetails.role);
              newObj.set('Email', email);
              newObj.set('Name', name);
              if (phone) {
                newObj.set('Phone', phone);
              }
              newObj.set('TenantId', {
                __type: 'Pointer',
                className: 'partners_Tenant',
                objectId: tenantRes.id,
              });
              if (userDetails && userDetails.company) {
                newObj.set('Company', userDetails.company);
              }
              if (userDetails && userDetails.jobTitle) {
                newObj.set('JobTitle', userDetails.jobTitle);
              }
              const extRes = await newObj.save(null, { useMasterKey: true });
              if (subscription) {
                await saveSubscription(extRes.id, user.id, tenantRes.id, subscription);
              }
            }
          } catch (err) {
            console.log('Err ', err);
          }
          return parseData;
        }
      } catch (err) {
        console.log('err ', err);
        if (err.code === 202) {
          const params = { email: email };
          const userRes = await Parse.Cloud.run('getUserId', params);
          contactQuery.set('CreatedBy', currentUserPtr);
          contactQuery.set('UserId', {
            __type: 'Pointer',
            className: '_User',
            objectId: userRes.id,
          });
          const acl = new Parse.ACL();
          acl.setReadAccess(userRes.id, true);
          acl.setWriteAccess(userRes.id, true);
          acl.setReadAccess(currentUser.id, true);
          acl.setWriteAccess(currentUser.id, true);
          contactQuery.setACL(acl);
          const res = await contactQuery.save();
          const parseData = JSON.parse(JSON.stringify(res));
          return parseData;
        }
      }
    } else {
      throw new Parse.Error(Parse.Error.DUPLICATE_VALUE, 'Contact already exists.');
    }
  } else if (jwttoken) {
    const jwtDecode = parseJwt(jwttoken);
    const userCls = new Parse.Query(Parse.User);
    userCls.equalTo('email', jwtDecode?.user_email);
    const userRes = await userCls.first({ useMasterKey: true });
    const userId = userRes?.id;
    const tokenQuery = new Parse.Query('appToken');
    tokenQuery.equalTo('userId', {
      __type: 'Pointer',
      className: '_User',
      objectId: userId,
    });
    const appRes = await tokenQuery.first({ useMasterKey: true });
    const decoded = jwt.verify(jwttoken, appRes?.get('token'));
    const currentUser = userRes;
    const currentUserPtr = { __type: 'Pointer', className: '_User', objectId: userId };
    if (decoded?.user_email) {
      const query = new Parse.Query('contracts_Contactbook');
      query.equalTo('CreatedBy', currentUserPtr);
      query.notEqualTo('IsDeleted', true);
      query.equalTo('Email', email);
      const res = await query.first({ useMasterKey: true });
      if (!res) {
        const contactQuery = new Parse.Object('contracts_Contactbook');
        contactQuery.set('Name', name);
        if (phone) {
          contactQuery.set('Phone', phone);
        }
        contactQuery.set('Email', email);
        contactQuery.set('UserRole', 'contracts_Guest');
        contactQuery.set('IsDeleted', false);
        if (tenantId) {
          contactQuery.set('TenantId', {
            __type: 'Pointer',
            className: 'partners_Tenant',
            objectId: tenantId,
          });
        }
        try {
          const _users = Parse.Object.extend('User');
          const _user = new _users();
          _user.set('name', name);
          _user.set('username', email);
          _user.set('email', email);
          _user.set('password', 'AccrePro@12');
          if (phone) {
            _user.set('phone', phone);
          }

          const user = await _user.save();
          if (user) {
            contactQuery.set('CreatedBy', currentUserPtr);
            contactQuery.set('UserId', user);
            const acl = new Parse.ACL();
            acl.setReadAccess(user.id, true);
            acl.setWriteAccess(user.id, true);
            acl.setReadAccess(currentUser.id, true);
            acl.setWriteAccess(currentUser.id, true);
            contactQuery.setACL(acl);

            const res = await contactQuery.save();
            const parseData = JSON.parse(JSON.stringify(res));
            return parseData;
          }
        } catch (err) {
          console.log('err ', err);
          if (err.code === 202) {
            const params = { email: email };
            const userRes = await Parse.Cloud.run('getUserId', params);
            contactQuery.set('CreatedBy', currentUserPtr);
            contactQuery.set('UserId', {
              __type: 'Pointer',
              className: '_User',
              objectId: userRes.id,
            });
            const acl = new Parse.ACL();
            acl.setReadAccess(userRes.id, true);
            acl.setWriteAccess(userRes.id, true);
            acl.setReadAccess(currentUser.id, true);
            acl.setWriteAccess(currentUser.id, true);
            contactQuery.setACL(acl);
            const res = await contactQuery.save();
            const parseData = JSON.parse(JSON.stringify(res));
            return parseData;
          }
        }
      } else {
        throw new Parse.Error(Parse.Error.DUPLICATE_VALUE, 'Contact already exists.');
      }
    } else {
      throw new Parse.Error(Parse.Error.INVALID_SESSION_TOKEN, 'Invalid token.');
    }
  }
}

async function saveSubscription(extUserId, UserId, tenantId, subscription) {
  const SubscriptionId = subscription?.data?.subscription?.subscription_id || '';
  const Next_billing_date = subscription?.data?.subscription?.next_billing_at || '';
  const planCode = subscription?.data?.subscription?.plan?.plan_code || '';
  const credits = planCredits?.[planCode] || 0;

  try {
    const createSubscription = new Parse.Object('contracts_Subscriptions');
    createSubscription.set('SubscriptionId', SubscriptionId);
    createSubscription.set('SubscriptionDetails', subscription);
    createSubscription.set('ExtUserPtr', {
      __type: 'Pointer',
      className: 'contracts_Users',
      objectId: extUserId,
    });
    createSubscription.set('CreatedBy', {
      __type: 'Pointer',
      className: '_User',
      objectId: UserId,
    });
    createSubscription.set('TenantId', {
      __type: 'Pointer',
      className: 'partners_Tenant',
      objectId: tenantId,
    });
    createSubscription.set('Next_billing_date', new Date(Next_billing_date));
    createSubscription.set('PlanCode', planCode);
    if (credits > 0) {
      createSubscription.set('AllowedCredits', credits);
      createSubscription.set('PlanCredits', credits);
    }
    await createSubscription.save(null, { useMasterKey: true });
  } catch (err) {
    console.log('err in save subscription pgsignup', err);
  }
}