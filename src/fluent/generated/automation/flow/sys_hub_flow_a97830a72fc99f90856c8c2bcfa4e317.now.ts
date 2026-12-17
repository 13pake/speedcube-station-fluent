import { Flow, trigger, wfa } from '@servicenow/sdk/automation'
import { Record } from '@servicenow/sdk/core'

Flow(
    {
        $id: Now.ID['a97830a72fc99f90856c8c2bcfa4e317'],
        name: 'Notify owner when service completes',
        internalName: 'notify_owner_when_service_completes',
    },
    wfa.trigger(
        trigger.record.updated,
        {
            $id: Now.ID['c38874a72fc99f90856c8c2bcfa4e318'],
        },
        {
            table: 'x_escla_speedcub_1_service_request',
            condition: 'stateCHANGESTO3',
            run_on_extended: 'false',
            run_flow_in: 'any',
            run_when_user_list: [],
            run_when_setting: 'both',
            run_when_user_setting: 'any',
            trigger_strategy: 'once',
        }
    ),
    () => {}
)
Record({
    $id: Now.ID['2178f0a72fc99f90856c8c2bcfa4e35c'],
    table: 'sys_flow_cat_variable_model',
    data: {
        id: 'a97830a72fc99f90856c8c2bcfa4e317',
        name: 'Notify owner when service completes',
    },
})
