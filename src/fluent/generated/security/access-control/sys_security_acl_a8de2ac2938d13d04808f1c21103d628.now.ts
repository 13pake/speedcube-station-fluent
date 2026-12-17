import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['a8de2ac2938d13d04808f1c21103d628'],
    description:
        'Allow create for records in x_escla_speedcub_1_speedcube, for users with role x_escla_speedcub_1.speedcuber.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_escla_speedcub_1.speedcuber'],
    table: 'x_escla_speedcub_1_speedcube',
})
