import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['63bfae06938d13d04808f1c21103d695'],
    description:
        'Allow write for records in x_escla_speedcub_1_service_request, for users with role x_escla_speedcub_1.technician.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_escla_speedcub_1.technician'],
    table: 'x_escla_speedcub_1_service_request',
})
