import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['9fbfae06938d13d04808f1c21103d686'],
    description:
        'Allow read for records in x_escla_speedcub_1_service_request, for users with role x_escla_speedcub_1.technician.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_escla_speedcub_1.technician'],
    table: 'x_escla_speedcub_1_service_request',
})
