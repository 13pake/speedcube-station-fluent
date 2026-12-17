import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['3f333a4a938d13d04808f1c21103d6d4'],
    name: 'Validate service completion',
    table: 'x_escla_speedcub_1_service_request',
    when: 'before',
    action: ['update', 'insert'],
    filterCondition: 'state=3^EQ',
    script: Now.include('./sys_script_3f333a4a938d13d04808f1c21103d6d4.server.js'),
})
