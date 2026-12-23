import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '20de2ac2938d13d04808f1c21103d641': {
                        table: 'sys_security_acl'
                        id: '20de2ac2938d13d04808f1c21103d641'
                    }
                    '2178f0a72fc99f90856c8c2bcfa4e35c': {
                        table: 'sys_flow_cat_variable_model'
                        id: '2178f0a72fc99f90856c8c2bcfa4e35c'
                    }
                    '256c7446931557144808f1c21103d64d': {
                        table: 'sys_hub_action_instance_v2'
                        id: '256c7446931557144808f1c21103d64d'
                    }
                    '2bbfae06938d13d04808f1c21103d6af': {
                        table: 'sys_security_acl'
                        id: '2bbfae06938d13d04808f1c21103d6af'
                    }
                    '316c7446931557144808f1c21103d665': {
                        table: 'sys_flow_record_trigger'
                        id: '316c7446931557144808f1c21103d665'
                    }
                    '3f333a4a938d13d04808f1c21103d6d4': {
                        table: 'sys_script'
                        id: '3f333a4a938d13d04808f1c21103d6d4'
                    }
                    '403e6a82938d13d04808f1c21103d67c': {
                        table: 'sys_embedded_help_role'
                        id: '403e6a82938d13d04808f1c21103d67c'
                    }
                    '4c3e6a82938d13d04808f1c21103d66b': {
                        table: 'sys_embedded_help_role'
                        id: '4c3e6a82938d13d04808f1c21103d66b'
                    }
                    '5c047a8a938d13d04808f1c21103d6e9': {
                        table: 'sys_script_include'
                        id: '5c047a8a938d13d04808f1c21103d6e9'
                    }
                    '5fbfae06938d13d04808f1c21103d66b': {
                        table: 'sys_security_acl'
                        id: '5fbfae06938d13d04808f1c21103d66b'
                    }
                    '616c7446931557144808f1c21103d64f': {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '616c7446931557144808f1c21103d64f'
                    }
                    '63bfae06938d13d04808f1c21103d695': {
                        table: 'sys_security_acl'
                        id: '63bfae06938d13d04808f1c21103d695'
                    }
                    '63bfee06938d13d04808f1c21103d605': {
                        table: 'sys_package_dependency_m2m'
                        id: '63bfee06938d13d04808f1c21103d605'
                    }
                    '696c7446931557144808f1c21103d60a': {
                        table: 'sys_hub_flow_snapshot'
                        id: '696c7446931557144808f1c21103d60a'
                    }
                    '696c7446931557144808f1c21103d60c': {
                        table: 'sys_flow_cat_variable_model'
                        id: '696c7446931557144808f1c21103d60c'
                    }
                    '6bbfae06938d13d04808f1c21103d6d1': {
                        table: 'sys_wizard_answer'
                        id: '6bbfae06938d13d04808f1c21103d6d1'
                    }
                    '716c7446931557144808f1c21103d666': {
                        table: 'sys_trigger_runner_mapping'
                        id: '716c7446931557144808f1c21103d666'
                    }
                    '803e6a82938d13d04808f1c21103d674': {
                        table: 'sys_embedded_help_role'
                        id: '803e6a82938d13d04808f1c21103d674'
                    }
                    '9fbfae06938d13d04808f1c21103d686': {
                        table: 'sys_security_acl'
                        id: '9fbfae06938d13d04808f1c21103d686'
                    }
                    a8de2ac2938d13d04808f1c21103d628: {
                        table: 'sys_security_acl'
                        id: 'a8de2ac2938d13d04808f1c21103d628'
                    }
                    a97830a72fc99f90856c8c2bcfa4e317: {
                        table: 'sys_hub_flow'
                        id: 'a97830a72fc99f90856c8c2bcfa4e317'
                    }
                    b4de2ac2938d13d04808f1c21103d65d: {
                        table: 'sys_security_acl'
                        id: 'b4de2ac2938d13d04808f1c21103d65d'
                    }
                    bd6c7446931557144808f1c21103d666: {
                        table: 'sys_flow_trigger_plan'
                        id: 'bd6c7446931557144808f1c21103d666'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'a30fc85d239d4474b843986c21dba671'
                    }
                    c38874a72fc99f90856c8c2bcfa4e318: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'c38874a72fc99f90856c8c2bcfa4e318'
                    }
                    f0de2ac2938d13d04808f1c21103d66d: {
                        table: 'sys_security_acl'
                        id: 'f0de2ac2938d13d04808f1c21103d66d'
                    }
                    mock_service_completion_notification: {
                        table: 'sys_hub_action_instance_v2'
                        id: '23559105c56f46a6b3bfa3dfe6726c2c'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f83fe376233e403a8947050d1a74a3c5'
                    }
                }
                composite: [
                    {
                        table: 'sys_user_role'
                        id: '043e6a82938d13d04808f1c21103d669'
                        key: {
                            name: 'x_escla_speedcub_1.technician'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '094873bc7a38485a8bbc4e24f0c1f404'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c4678e32fc99f90856c8c2bcfa4e330'
                        key: {
                            sys_ui_section: {
                                id: '94eea282938d13d04808f1c21103d6c6'
                                key: {
                                    name: 'x_escla_speedcub_1_speedcube'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'owner'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0d12abbbfb5e41c3aaef9914c07d1f38'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'tension_setting'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15cf2246938d13d04808f1c21103d650'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '178874a72fc99f90856c8c2bcfa4e3ce'
                        deleted: true
                        key: {
                            model: 'a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '190d709cb2eb442992dc2e9e73bb0f31'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19cf2246938d13d04808f1c21103d64d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '1b88b4a72fc99f90856c8c2bcfa4e316'
                        deleted: true
                        key: {
                            model: 'a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'changed_fields'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1dcf2246938d13d04808f1c21103d64a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20df321fdeb44c12829a9e012222cb46'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '216c7446931557144808f1c21103d628'
                        deleted: true
                        key: {
                            model: '696c7446931557144808f1c21103d60a'
                            element: 'changed_fields'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '22b170af2f899f90856c8c2bcfa4e30e'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                            value: 'clean_lube'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '22b170af2f899f90856c8c2bcfa4e31d'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                            value: 'competition_tune'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '254f6206938d13d04808f1c21103d6fe'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '256c7446931557144808f1c21103d60e'
                        deleted: true
                        key: {
                            model: '696c7446931557144808f1c21103d60a'
                            element: 'current'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '26312a2ba10346f5b4df6e67cc6bb07d'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '27bfae06938d13d04808f1c21103d68d'
                        key: {
                            sys_security_acl: '9fbfae06938d13d04808f1c21103d686'
                            sys_user_role: {
                                id: '043e6a82938d13d04808f1c21103d669'
                                key: {
                                    name: 'x_escla_speedcub_1.technician'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '296c7446931557144808f1c21103d62d'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_696c7446931557144808f1c21103d60a'
                            element: 'changed_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d4caa8a02aa4bbeb08e6fd38eb13797'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'test_turns_passed'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2fbfae06938d13d04808f1c21103d6b5'
                        key: {
                            sys_security_acl: '2bbfae06938d13d04808f1c21103d6af'
                            sys_user_role: {
                                id: '043e6a82938d13d04808f1c21103d669'
                                key: {
                                    name: 'x_escla_speedcub_1.technician'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30796445b6ac4d758329edbcabd686ab'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'test_turns_passed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '352c38eb2fc99f90856c8c2bcfa4e360'
                        key: {
                            sys_ui_form: {
                                id: '792c38eb2fc99f90856c8c2bcfa4e35d'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a49d36105fc4a4f86f360501631d37d'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3ab26ce5762c4f8d9c90123da668a283'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e7450b09ccc460a9506f8f055a3377d'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'magnet_setting'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3ec388509fb84320909b9c43d6fcf7ad'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '404678e32fc99f90856c8c2bcfa4e32f'
                        key: {
                            sys_ui_section: {
                                id: '94eea282938d13d04808f1c21103d6c6'
                                key: {
                                    name: 'x_escla_speedcub_1_speedcube'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manufacturer'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ac4615aac3142b5bec99f6cf1f4fe0a'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '4c3e6a82938d13d04808f1c21103d671'
                        key: {
                            name: 'x_escla_speedcub_1.admin'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '51cf2246938d13d04808f1c21103d647'
                        deleted: false
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '51cf2246938d13d04808f1c21103d64a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cmdb_ci'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5388b4a72fc99f90856c8c2bcfa4e312'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'current'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54272a8522c44339b11910c2c6f53a14'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'adjustable_magnets'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5794ae40d6b94373b146c4f1f6460311'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cleaned'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '590bf1bc1a4644a4abd501a20820a2f6'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59cf2246938d13d04808f1c21103d64f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b25ca60dd5c4a8e91b4623820991681'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lubricated'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b88b4a72fc99f90856c8c2bcfa4e307'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5cd716bbf9dc4433b85c5b831a4e5adc'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'magnet_setting'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5dcf2246938d13d04808f1c21103d64c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64596e7ebfce4317a4fceaa0f7dd7646'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '64b67ce32fc99f90856c8c2bcfa4e3f7'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                            value: 'GAN'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67bfae06938d13d04808f1c21103d69b'
                        key: {
                            sys_security_acl: '63bfae06938d13d04808f1c21103d695'
                            sys_user_role: {
                                id: '043e6a82938d13d04808f1c21103d669'
                                key: {
                                    name: 'x_escla_speedcub_1.technician'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68de2ac2938d13d04808f1c21103d634'
                        key: {
                            sys_security_acl: 'a8de2ac2938d13d04808f1c21103d628'
                            sys_user_role: {
                                id: '8c3e6a82938d13d04808f1c21103d679'
                                key: {
                                    name: 'x_escla_speedcub_1.speedcuber'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '696c7446931557144808f1c21103d617'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_696c7446931557144808f1c21103d60a'
                            element: 'current'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6ab170af2f899f90856c8c2bcfa4e30e'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6cb67ce32fc99f90856c8c2bcfa4e3fa'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                            value: 'QiYi'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f0a2400eda94a8481fb1bc1ce629053'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70274b1f97ac4358b6758671e354c090'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '792c38eb2fc99f90856c8c2bcfa4e35d'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7d59eb30d4a04477b7d84d09bdcdc4dc'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'magnet_setting'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '864352c5e428429f88331b1d054d39ea'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'owner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '884678e32fc99f90856c8c2bcfa4e32f'
                        key: {
                            sys_ui_section: {
                                id: '94eea282938d13d04808f1c21103d6c6'
                                key: {
                                    name: 'x_escla_speedcub_1_speedcube'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adjustable_magnets'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8915e4673b1c4517b12c13e1cb943ad4'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'test_turns_passed'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8c3e6a82938d13d04808f1c21103d679'
                        key: {
                            name: 'x_escla_speedcub_1.speedcuber'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c4678e32fc99f90856c8c2bcfa4e32d'
                        key: {
                            sys_ui_section: {
                                id: '94eea282938d13d04808f1c21103d6c6'
                                key: {
                                    name: 'x_escla_speedcub_1_speedcube'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f5b6126f37548548217665a271bd195'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'lubricated'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91cf2246938d13d04808f1c21103d64c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '94eea282938d13d04808f1c21103d6c6'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9dcf2246938d13d04808f1c21103d64e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e4663de9c39462cab425df1cc13db04'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'owner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e5f6bc4a60f4362a1f08fd856086f29'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a3a914b64e2744a59c4c34d85f3dd38e'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: 'a56c7446931557144808f1c21103d631'
                        deleted: true
                        key: {
                            model: '696c7446931557144808f1c21103d60a'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a91cbfbcb377401d92eddde53ba7665f'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a96c7446931557144808f1c21103d636'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_696c7446931557144808f1c21103d60a'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'acb67ce32fc99f90856c8c2bcfa4e3f7'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aeb170af2f899f90856c8c2bcfa4e32a'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'service_type'
                            value: 'magnet_adjustment'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b0de2ac2938d13d04808f1c21103d674'
                        key: {
                            sys_security_acl: 'f0de2ac2938d13d04808f1c21103d66d'
                            sys_user_role: {
                                id: '8c3e6a82938d13d04808f1c21103d679'
                                key: {
                                    name: 'x_escla_speedcub_1.speedcuber'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1cc4f7a350e467c8b1e61af198f4b53'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b270def6f7b843509e76ad4ae03f1e6e'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'speedcube'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b38dd50b7d154ac890239325b0cb29ab'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'b3d275d2402646bc9d268755dd44aa23'
                        key: {
                            logical_table_name: 'x_escla_speedcub_1_speedcube'
                            col_name_string: 'owner'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b4de2ac2938d13d04808f1c21103d654'
                        key: {
                            sys_security_acl: '20de2ac2938d13d04808f1c21103d641'
                            sys_user_role: {
                                id: '8c3e6a82938d13d04808f1c21103d679'
                                key: {
                                    name: 'x_escla_speedcub_1.speedcuber'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4f7d4b715e94c72b5fd15f915322241'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'cleaned'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b740a857802442d682a970f40f3bc086'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'tension_setting'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'bf4e6e82938d13d04808f1c21103d60e'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c04678e32fc99f90856c8c2bcfa4e330'
                        key: {
                            sys_ui_section: {
                                id: '94eea282938d13d04808f1c21103d6c6'
                                key: {
                                    name: 'x_escla_speedcub_1_speedcube'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c16803973cee4dc58d7b2151facde7bc'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'lubricated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7509e1dd4124d0680b2252b024ca26b'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb691d4505644d0e8215d2e9fabc4068'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cdde2ac2938d13d04808f1c21103d6a5'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd1cf2246938d13d04808f1c21103d64e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd5cf2246938d13d04808f1c21103d64b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd78a0837a905407eba24cf7c33672c13'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'speedcube'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de1c050b8b7a4be882542a0b930c1162'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'adjustable_magnets'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: 'df88b4a72fc99f90856c8c2bcfa4e30b'
                        deleted: true
                        key: {
                            model: 'a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'current'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dfbfae06938d13d04808f1c21103d67e'
                        key: {
                            sys_security_acl: '5fbfae06938d13d04808f1c21103d66b'
                            sys_user_role: {
                                id: '043e6a82938d13d04808f1c21103d669'
                                key: {
                                    name: 'x_escla_speedcub_1.technician'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e0102708d98b4c60a75832bfa781a589'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'speedcube'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0b67ce32fc99f90856c8c2bcfa4e3fc'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                            value: 'YJ'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e388b4a72fc99f90856c8c2bcfa4e31d'
                        deleted: true
                        key: {
                            name: 'var__m_sys_hub_flow_input_a97830a72fc99f90856c8c2bcfa4e317'
                            element: 'changed_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3ee9611433e40659754c3b91bb39ea6'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e4b67ce32fc99f90856c8c2bcfa4e3f9'
                        key: {
                            name: 'x_escla_speedcub_1_speedcube'
                            element: 'manufacturer'
                            value: 'MoYu'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f0de2ac2938d13d04808f1c21103d664'
                        key: {
                            sys_security_acl: 'b4de2ac2938d13d04808f1c21103d65d'
                            sys_user_role: {
                                id: '8c3e6a82938d13d04808f1c21103d679'
                                key: {
                                    name: 'x_escla_speedcub_1.speedcuber'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f21af1c4553544dba8e916200f9179be'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                            element: 'cleaned'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f3bfee06938d13d04808f1c21103d608'
                        key: {
                            name: 'x_escla_speedcub_1_service_request'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e304'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e305'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e306'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lubricated'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e307'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'magnet_setting'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e308'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e309'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e30a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7477c272fc99f90856c8c2bcfa4e30b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f77720fdece74bfbab218060e156aa67'
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tension_setting'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e303'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '11cfa206938d13d04808f1c21103d608'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e304'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'speedcube'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e305'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cleaned'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e306'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tension_setting'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e307'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'test_turns_passed'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e308'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e309'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e30a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff477c272fc99f90856c8c2bcfa4e30b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '51cf2246938d13d04808f1c21103d647'
                                key: {
                                    name: 'x_escla_speedcub_1_service_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'ffbfee06938d13d04808f1c21103d62a'
                        key: {
                            category: 'x_escla_speedcub_1_service_request'
                            prefix: 'SSR'
                        }
                    },
                ]
            }
        }
    }
}
