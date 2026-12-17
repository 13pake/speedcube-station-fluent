import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['f0de2ac2938d13d04808f1c21103d66d'],
    description:
        'Allow delete for records in x_escla_speedcub_1_speedcube, for users with role x_escla_speedcub_1.speedcuber.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_escla_speedcub_1.speedcuber'],
    table: 'x_escla_speedcub_1_speedcube',
})
