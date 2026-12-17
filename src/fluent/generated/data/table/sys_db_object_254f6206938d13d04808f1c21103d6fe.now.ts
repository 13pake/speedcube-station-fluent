import { BooleanColumn, ChoiceColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_escla_speedcub_1_service_request = Table({
    actions: {
        read: true,
        update: true,
        delete: false,
        create: true,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    autoNumber: {
        prefix: 'SSR',
    },
    extends: 'task',
    label: 'Speedcube Service Request',
    name: 'x_escla_speedcub_1_service_request',
    schema: {
        magnet_setting: StringColumn({
            label: [
                {
                    label: 'Magnet setting',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        cleaned: BooleanColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        tension_setting: StringColumn({
            label: [
                {
                    label: 'Tension setting',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        service_type: ChoiceColumn({
            choices: {
                clean_lube: {
                    label: 'Clean & lube',
                    sequence: 0,
                },
                competition_tune: {
                    label: 'Competition tune',
                    sequence: 1,
                },
                magnet_adjustment: {
                    label: 'Magnet adjustment',
                    sequence: 2,
                },
            },
            dropdown: 'dropdown_with_none',
            label: [
                {
                    label: 'Service type',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        lubricated: BooleanColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        speedcube: ReferenceColumn({
            maxLength: 32,
            referenceTable: 'x_escla_speedcub_1_speedcube',
        }),
        test_turns_passed: BooleanColumn({
            label: [
                {
                    label: 'Test turns passed',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
    },
    createAccessControls: true,
    userRole: 'x_escla_speedcub_1.technician',
})
