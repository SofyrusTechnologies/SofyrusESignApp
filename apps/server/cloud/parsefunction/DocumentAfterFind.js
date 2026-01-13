import { useLocal } from '../../Utils.js';
import getPresignedUrl from './getSignedUrl.js';

async function DocumentAfterFind(request) {
  if (request.objects.length === 1) {
    if (request.objects) {
      const obj = request.objects[0];
      const FileAdapterId = obj?.get('FileAdapterId') || '';
      if (FileAdapterId || useLocal !== 'true') {
        const SignedUrl = obj?.get('SignedUrl') && obj?.get('SignedUrl');
        const Url = obj?.get('URL') && obj?.get('URL');
        const certificateUrl = obj.get('CertificateUrl') && obj.get('CertificateUrl');
        let fileAdapter = {};
        if (FileAdapterId) {
          const tenantId = obj?.get('ExtUserPtr')?.get('TenantId');
          if (tenantId) {
            const _tenantId = JSON.parse(JSON.stringify(obj?.get('ExtUserPtr')?.get('TenantId')));
            fileAdapter = _tenantId?.FileAdapters?.find(x => x.id === FileAdapterId) || {};
          }
        }
        if (SignedUrl) {
          obj.set('SignedUrl', await getPresignedUrl(SignedUrl, fileAdapter));
        }
        if (Url) {
          obj.set('URL', await getPresignedUrl(Url, fileAdapter));
        }
        if (certificateUrl) {
          obj.set('CertificateUrl', await getPresignedUrl(certificateUrl, fileAdapter));
        }
        return [obj];
      }
    }
  } else {
    await Promise.all(
      request.objects.map(async obj => {
        const SignedUrl = obj?.get('SignedUrl');
        const Url = obj?.get('URL');
        const certificateUrl = obj?.get('CertificateUrl');
        const FileAdapterId = obj?.get('FileAdapterId') || '';
        let fileAdapter = {};

        if (FileAdapterId || useLocal !== 'true') {
          const tenantId = obj?.get('ExtUserPtr')?.get('TenantId');
          if (tenantId) {
            const _tenantId = JSON.parse(JSON.stringify(obj?.get('ExtUserPtr')?.get('TenantId')));
            fileAdapter = _tenantId?.FileAdapters?.find(x => x.id === FileAdapterId) || {};
          }
        }

        if (SignedUrl) {
          obj.set('SignedUrl', await getPresignedUrl(SignedUrl, fileAdapter));
        }

        if (Url) {
          obj.set('URL', await getPresignedUrl(Url, fileAdapter));
        }

        if (certificateUrl) {
          obj.set('CertificateUrl', await getPresignedUrl(certificateUrl, fileAdapter));
        }
      })
    );
    return request.objects;
  }
}
export default DocumentAfterFind;
