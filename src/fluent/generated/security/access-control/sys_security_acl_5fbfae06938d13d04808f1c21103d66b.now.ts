import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['5fbfae06938d13d04808f1c21103d66b'],
    description:
        'Allow create for records in x_escla_speedcub_1_service_request, for users with role x_escla_speedcub_1.technician.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_escla_speedcub_1.technician'],
    table: 'x_escla_speedcub_1_service_request',
})
