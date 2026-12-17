import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['2bbfae06938d13d04808f1c21103d6af'],
    description:
        'Allow delete for records in x_escla_speedcub_1_service_request, for users with role x_escla_speedcub_1.technician.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_escla_speedcub_1.technician'],
    table: 'x_escla_speedcub_1_service_request',
})
