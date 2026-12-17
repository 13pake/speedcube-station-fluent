import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['5c047a8a938d13d04808f1c21103d6e9'],
    name: 'SpeedcubeServicePolicy',
    script: Now.include('./sys_script_include_5c047a8a938d13d04808f1c21103d6e9.server.js'),
    apiName: 'x_escla_speedcub_1.SpeedcubeServicePolicy',
    clientCallable: false,
    mobileCallable: false,
    active: true,
    protectionPolicy: 'read',
})
