import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['b4de2ac2938d13d04808f1c21103d65d'],
    description:
        'Allow write for records in x_escla_speedcub_1_speedcube, for users with role x_escla_speedcub_1.speedcuber.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_escla_speedcub_1.speedcuber'],
    table: 'x_escla_speedcub_1_speedcube',
})
