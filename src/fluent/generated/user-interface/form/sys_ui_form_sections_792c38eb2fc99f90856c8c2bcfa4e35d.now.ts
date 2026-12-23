import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_escla_speedcub_1_service_request',
    view: default_view,
    sections: [
        {
            caption: '',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        {
                            field: 'speedcube',
                            type: 'table_field',
                        },
                        {
                            field: 'service_type',
                            type: 'table_field',
                        },
                        {
                            field: 'cleaned',
                            type: 'table_field',
                        },
                        {
                            field: 'lubricated',
                            type: 'table_field',
                        },
                        {
                            field: 'tension_setting',
                            type: 'table_field',
                        },
                        {
                            field: 'magnet_setting',
                            type: 'table_field',
                        },
                        {
                            field: 'test_turns_passed',
                            type: 'table_field',
                        },
                    ],
                    rightElements: [
                        {
                            field: 'active',
                            type: 'table_field',
                        },
                        {
                            field: 'state',
                            type: 'table_field',
                        },
                        {
                            field: 'parent',
                            type: 'table_field',
                        },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        {
                            field: 'short_description',
                            type: 'table_field',
                        },
                        {
                            field: 'description',
                            type: 'table_field',
                        },
                        {
                            field: 'work_notes',
                            type: 'table_field',
                        },
                    ],
                },
            ],
            title: true,
        },
    ],
})
