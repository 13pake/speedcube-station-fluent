import { BooleanColumn, ChoiceColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_escla_speedcub_1_speedcube = Table({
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
    display: 'name',
    index: [
        {
            name: 'index',
            unique: false,
            element: 'owner',
        },
    ],
    label: 'Speedcube',
    name: 'x_escla_speedcub_1_speedcube',
    schema: {
        name: StringColumn({
            maxLength: 100,
        }),
        adjustable_magnets: BooleanColumn({
            label: [
                {
                    label: 'Adjustable magnets',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        owner: ReferenceColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 32,
            referenceTable: 'sys_user',
        }),
        manufacturer: ChoiceColumn({
            choices: {
                GAN: {
                    label: 'GAN',
                    sequence: 0,
                },
                MoYu: {
                    label: 'MoYu',
                    sequence: 1,
                },
                QiYi: {
                    label: 'QiYi',
                    sequence: 2,
                },
                YJ: {
                    label: 'YJ',
                    sequence: 3,
                },
            },
            dropdown: 'dropdown_with_none',
            maxLength: 40,
        }),
    },
    createAccessControls: true,
    userRole: 'x_escla_speedcub_1.speedcuber',
})
