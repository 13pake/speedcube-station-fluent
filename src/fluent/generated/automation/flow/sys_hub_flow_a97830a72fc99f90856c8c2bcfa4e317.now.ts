import { action, Flow, trigger, wfa } from '@servicenow/sdk/automation'
import { Record } from '@servicenow/sdk/core'

Flow(
    {
        $id: Now.ID['a97830a72fc99f90856c8c2bcfa4e317'],
        name: 'Notify owner when service completes',
        internalName: 'notify_owner_when_service_completes',
        masterSnapshot: '696c7446931557144808f1c21103d60a',
        status: 'published',
        active: true,
    },
    wfa.trigger(
        trigger.record.updated,
        {
            $id: Now.ID['c38874a72fc99f90856c8c2bcfa4e318'],
            remoteTriggerId: '316c7446931557144808f1c21103d665',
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
    () => {
        wfa.action(
            action.core.log,
            {
                $id: Now.ID['mock_service_completion_notification'],
            },
            {
                log_level: 'info',
                log_message:
                    '[Speedcube Station] Mock owner notification: service request is Closed Complete. Email not sent.',
            }
        )
    }
)
Record({
    $id: Now.ID['2178f0a72fc99f90856c8c2bcfa4e35c'],
    table: 'sys_flow_cat_variable_model',
    data: {
        id: 'a97830a72fc99f90856c8c2bcfa4e317',
        name: 'Notify owner when service completes',
    },
})
Record({
    $id: Now.ID['616c7446931557144808f1c21103d64f'],
    table: 'sys_hub_trigger_instance_v2',
    data: {
        flow: '696c7446931557144808f1c21103d60a',
        name: 'Updated',
        trigger_definition: 'bb695e60c31322002841b63b12d3aea5',
        trigger_inputs:
            'H4sIAAAAAAAA/+1Y30/bMBD+V6I8bVIngfbGG+PHhsRAgm57QChy7UtrzbU7+9KSIf73nROnDUkK2UbGpvEEOf+47+6+72z36jZGK6dTsCfaIdMcLnN3IuK9OB7Fik1A0b9jNlFA31IjWM3UOF8AmdGbE83mfkzAArQAjeVSPjOSw6l09H11PYrnTAuGxubxHtoMRnFqzXwM84ViSHulTDkyGivAxnu7OzujuNg3OKENl0xl/vsmAccVS9wCQPBskuwmDuySnCUWvmVADgmMdLRx/vln1vCZVMKCLvEumCX/6NHctvLQgIYd6QiRUBxwgz4xYh1kLRXBYoGJc63y2pQbJ79DsT5zkNSSG2aklzOzuoAUCDGHY6kLd2FQGc7U+oshVXiSITiK5e5unZ1jCSoU2nErF7jPUS6rYtyN+jDjItPRlxno6BMlNCrK3aLJVEkBiSrH+tOkCvQxnhTEqEELxbGZTlaELKH82cp7RaI2RfoRoDPchxxiRwr+VmrETCx9mX0evUbjobhyCc5J4/8iSj1tM6ZkxSNsuaVAvXjJWZGMtCplsRkr8ZH5NLj3WYw8htTYsn4nm4kVJr/gZM6mgRLkQQHHWoVSWln7+ihpGYWwycMWUNropA+wM6Pf/ElcE4OzOpgKxzuy30sQMXMbOPeb6H5N903ZuTWblvdjayg9WH9G7W3CbneODQr/z2pPlVkRiZ5a4EznLcp6T1ITS/OIG3J2g4NJhuQBU2syLbahuD9jGN0y/vVhEJsZ0SsBKcsUvn5uoXps1AZrGi1r2ZBoaeyp0A3JOh296HGTqnMdHYWgo+Iu655amgXyBiGpcfLMUjqwOESqtEdYIRhIpn68jYXO2hqg6gr/rKqgq8GaixtlVPgb2qjMPdXRWfKtvl/EUmbuwGghsbx3NfVRDblBXjOhNLwGoCIEoUU4+LB/9v7ocnz+tk2N9oQeJKmH2uEcO6IejBXhl4FfJcWKaXQJmoQJkdQQr9vS3AhQh7WaBSbQSbHI0MV3tYqSMtZP/CHfzAM9grruSHSt9/cj/z4drOsaDYlJO583Mo1CcqgXTfIIZ0CYFJ3UtHOBarjDQBtf0Ca0QxPRQGT/CLineeUUPy60nzq/f43qYuQjzl9Oi036xuWsp5ZxpiWZEz5jelrelSruHpOagfFZVE6JyikD6po3frTgwzmDJdi8Faw3RtlCeKkM5ZmpFctdq31Rd/CNItwayUCS0KUInq0lVGeXQ0szp3mtG4RiNdpBsPbsBxtCb/f3rzSA/nq//gHFIbPmEBkAAA==',
        trigger_type: 'record_update',
    },
})
Record({
    $id: Now.ID['256c7446931557144808f1c21103d64d'],
    table: 'sys_hub_action_instance_v2',
    data: {
        action_type: '5bc1bcc6531003003bf1d9109ec587d4',
        action_type_parent: '0e0ae8c2531003003bf1d9109ec587c8',
        compiled_snapshot: '5bc1bcc6531003003bf1d9109ec587d4',
        flow: '696c7446931557144808f1c21103d60a',
        order: '1',
        ui_id: '23559105-c56f-46a6-b3bf-a3dfe6726c2c',
        values: 'H4sIAAAAAAAA/+VUUW/aMBD+K5GfISJQ1pW3CVppUmmlIbGHCqGLcwFrjp3aDpSh/vedEwNRi7YhbXuZlIfc5zvffefv7mnPFBTIRkzq1VLiBiXrsA3IymNC5ZrMTNhSwm4e0M8NWoKhSIeGjfaMr4XMDCo2elp0mMjIbZjyJOX8w3CQ9HoD+tI8yW6S3g3y4cfr7JqukJBSvhG7D3nPlOJ2pYf4WguOwb4PYeMDqE3my+h1GL44VBlS/hykxQ4rQGXgtNkdEYOQPSp5AtZCObqN7lmjLJu/Al6s+E6Zr3o+IkfixrE5O5rL0JgGzifgYOZMxV1lgmtTtqWu7I9ku93oQSuMut1Wp1skXjsn39DqN+8RPJO251cwSqhVy3lLyMm533a+NUablisGO/gOXukNM8yhkm58OYPktxn0L2EwuIDBlWfQNP+xdEKTLlni1QOpPDyNllWhHhrFsSPf+RvpN+jk7ARUliSApRecV1CQUz5b6+2Xg0buhKorCodSc5BHC5wzIq2c7++eocSCLloWUJbUiGVp9EbUwVRsEa8kGXEu9ZaSWrFSMXBPLSZ9Q3xH+KSG52CEpzmlayj4tcPszo4lWHsiSxJePle+koZ64LCsG1WHcCNK94kSbDCU69vfGtACrYUVtt7gaVYiZrxKMZo58KUtoqnm3yK9VWgipZ3IBa8PRpFFs6HXiQw+V2hdJGw0ltpiFo11UUraK3F0W4CQPo68lYvfb6J/kPFXW64/+NmWw2Fry02PHTvbxrDpLEminoL2ppsdwMOI/YVN1x8O/8yqO7c83o/jRdP4/w3b4gdaDblXmgcAAA==',
    },
})
Record({
    $id: Now.ID['696c7446931557144808f1c21103d60c'],
    table: 'sys_flow_cat_variable_model',
    data: {
        id: '696c7446931557144808f1c21103d60a',
        name: 'Notify owner when service completes',
    },
})
Record({
    $id: Now.ID['316c7446931557144808f1c21103d665'],
    table: 'sys_flow_record_trigger',
    data: {
        active: 'true',
        condition: 'stateCHANGESTO3',
        on_delete: 'false',
        on_insert: 'false',
        on_update: 'true',
        run_flow_in: 'background',
        run_on_extended: 'false',
        run_when_setting: 'both',
        run_when_user_setting: 'any',
        sys_domain: 'global',
        table: 'x_escla_speedcub_1_service_request',
    },
})
Record({
    $id: Now.ID['716c7446931557144808f1c21103d666'],
    table: 'sys_trigger_runner_mapping',
    data: {
        active: 'true',
        data: '{"run_flow_in":"background","run_when_user_list":[],"run_when_setting":"both","run_when_user_setting":"any","run_on_extended":"false"}',
        identifier: 'a97830a72fc99f90856c8c2bcfa4e317',
        identifier_type: 'flow',
        runner: 'FDTriggerRunner',
        trigger: '316c7446931557144808f1c21103d665',
    },
})
Record({
    $id: Now.ID['bd6c7446931557144808f1c21103d666'],
    table: 'sys_flow_trigger_plan',
    data: {
        binding_strategy: 'com.snc.process_flow.engine.binding.OncePerRecord',
        plan: '{"@class":"com.snc.process_flow.engine.serialization.plan_data.ChunkingPlanData","chunk_data":{"table":"sys_flow_trigger_plan","id":"bd6c7446931557144808f1c21103d666","name":"plan","plan_signature":null},"plan_data":"CHUNKING_PLAN"}',
        plan_id: 'a97830a72fc99f90856c8c2bcfa4e317',
        snapshot: '0accb8462f519bd0856c8c2bcfa4e32a',
        sys_domain: 'global',
        trigger: '316c7446931557144808f1c21103d665',
    },
})
