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
                    atf_incompatible_magnet_service_cannot_close: {
                        table: 'sys_atf_test'
                        id: 'd0f3d0a633fe4fd7bc4e1cc36fb55c07'
                    }
                    atf_incomplete_attempt_close: {
                        table: 'sys_atf_step'
                        id: 'c5b3cf29731d465ca5d56804e5337c05'
                    }
                    atf_incomplete_create_cube: {
                        table: 'sys_atf_step'
                        id: '08819c5c4a3c433ea8fcf07f40ac1f33'
                    }
                    atf_incomplete_create_request: {
                        table: 'sys_atf_step'
                        id: 'ea8bca3ce0144b11879ae5b3130917df'
                    }
                    atf_incomplete_create_user: {
                        table: 'sys_atf_step'
                        id: '2803d36d0d0e47468023375877c90d96'
                    }
                    atf_incomplete_service_cannot_close: {
                        table: 'sys_atf_test'
                        id: '9823518a5e8e4ec088589c703ee9bc69'
                    }
                    atf_incomplete_validate_setup: {
                        table: 'sys_atf_step'
                        id: '93fb2d5f14d24d6f96c682e5e0105bd1'
                    }
                    atf_incomplete_validate_wip: {
                        table: 'sys_atf_step'
                        id: '04164bbdc4cd4815af12d1bf1a402c2e'
                    }
                    atf_magnet_attempt_close: {
                        table: 'sys_atf_step'
                        id: '701c81f3edd34c768f1f99527c7a4e27'
                    }
                    atf_magnet_create_cube: {
                        table: 'sys_atf_step'
                        id: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                    }
                    atf_magnet_create_request: {
                        table: 'sys_atf_step'
                        id: 'c945ab8f2fc645cdb6ee7d011416d31f'
                    }
                    atf_magnet_create_user: {
                        table: 'sys_atf_step'
                        id: 'c188d73158cb49c9999852faaf031493'
                    }
                    atf_magnet_validate_setup: {
                        table: 'sys_atf_step'
                        id: 'b279511c732a4c53b613845391f36d1e'
                    }
                    atf_magnet_validate_wip: {
                        table: 'sys_atf_step'
                        id: '02e36e59dd364f6398f6f3919c369f31'
                    }
                    atf_service_completion_suite: {
                        table: 'sys_atf_test_suite'
                        id: 'ff8ff3b5974c4627ac7ea9b75cfe1d55'
                    }
                    atf_valid_close_request: {
                        table: 'sys_atf_step'
                        id: 'f956e4d3017946b7b7fd31eb95060b01'
                    }
                    atf_valid_create_cube: {
                        table: 'sys_atf_step'
                        id: '1a65912e6cc04f29aeb2c1124d834687'
                    }
                    atf_valid_create_request: {
                        table: 'sys_atf_step'
                        id: '00f21144f1ed4d37928414b56a211679'
                    }
                    atf_valid_create_user: {
                        table: 'sys_atf_step'
                        id: 'db72f6e91ac041a395b2a780189ca51a'
                    }
                    atf_valid_service_closes: {
                        table: 'sys_atf_test'
                        id: '5509548170904ef58501851c9894643b'
                    }
                    atf_valid_validate_closed: {
                        table: 'sys_atf_step'
                        id: '73ddaaf3c6cd41f59583f91708e3c3ac'
                    }
                    atf_valid_validate_setup: {
                        table: 'sys_atf_step'
                        id: '41be056a9fe941ef82acc27fbdf2c20f'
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
                        table: 'sys_atf_test_suite_test'
                        id: '01a010bdd23d432b8a49f7a199a6d970'
                        key: {
                            test_suite: 'ff8ff3b5974c4627ac7ea9b75cfe1d55'
                            test: '5509548170904ef58501851c9894643b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '022e6f67debc4236b50a6840e11261b0'
                        key: {
                            document_key: 'f956e4d3017946b7b7fd31eb95060b01'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '033c4906cf5a496797b6bb5b26d9ab49'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '043e6a82938d13d04808f1c21103d669'
                        key: {
                            name: 'x_escla_speedcub_1.technician'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04963cbd10044c08ad2d56667107af29'
                        key: {
                            document_key: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04b98f77e40447ed8b5dfb88f958e0e5'
                        key: {
                            document_key: 'b279511c732a4c53b613845391f36d1e'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '053be45ca8da4e39aa608d1ad3c16928'
                        key: {
                            test_suite: 'ff8ff3b5974c4627ac7ea9b75cfe1d55'
                            test: '9823518a5e8e4ec088589c703ee9bc69'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '056b1398e07b47a98b71fcfb499a045f'
                        key: {
                            test_suite: 'ff8ff3b5974c4627ac7ea9b75cfe1d55'
                            test: 'd0f3d0a633fe4fd7bc4e1cc36fb55c07'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '06476fb626a04b809050aa14c86077f8'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '065a9a232a3f43b7a8de46ef44c7113b'
                        key: {
                            document_key: '04164bbdc4cd4815af12d1bf1a402c2e'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '081734676b8d4c4ea593c607ec7d6032'
                        key: {
                            document_key: '02e36e59dd364f6398f6f3919c369f31'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '082ece2c32984e1f97d37b69730e962d'
                        key: {
                            document_key: '04164bbdc4cd4815af12d1bf1a402c2e'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '08aa8e89ea2f479a867479f651b6cdaf'
                        key: {
                            document_key: 'c5b3cf29731d465ca5d56804e5337c05'
                            variable: '46dbcb535320220002c6435723dc3409'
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
                        table: 'sys_variable_value'
                        id: '099c11c78cc446afafd700e0f6778490'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ac0088b70b2408bb418e4f7826c93f9'
                        key: {
                            document_key: '02e36e59dd364f6398f6f3919c369f31'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0c31038e1a2540ec9e9c12cb86a6b098'
                        key: {
                            id: 'c5b3cf29731d465ca5d56804e5337c05'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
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
                        table: 'sys_variable_value'
                        id: '0ec9df3a78d649038c26eb4faaa9f629'
                        key: {
                            document_key: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10888520804f45e183e81d0dc56d2384'
                        key: {
                            document_key: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10b1fa8894034acbb8fee6b6b3827382'
                        key: {
                            document_key: 'c5b3cf29731d465ca5d56804e5337c05'
                            variable: '501c8f535320220002c6435723dc34da'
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
                        table: 'sys_variable_value'
                        id: '17ab8cf4d17c4f7a90c2c77b6963abf6'
                        key: {
                            document_key: '1a65912e6cc04f29aeb2c1124d834687'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: '1b790ea8a0834fa2a0dfa69d0f1882de'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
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
                        table: 'sys_element_mapping'
                        id: '1fc50813fdea4e66974a41ac5862af92'
                        key: {
                            id: 'b279511c732a4c53b613845391f36d1e'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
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
                        table: 'sys_variable_value'
                        id: '24ad015fe11546c4bb1c15df7966bb25'
                        key: {
                            document_key: '41be056a9fe941ef82acc27fbdf2c20f'
                            variable: '67400008676003007ba405225685efa4'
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
                        table: 'sys_variable_value'
                        id: '2a62a3f1fe3a4ce798b601f99e33d228'
                        key: {
                            document_key: 'c945ab8f2fc645cdb6ee7d011416d31f'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_variable_value'
                        id: '2fe610a79beb4eaf99bd668762eabe11'
                        key: {
                            document_key: '00f21144f1ed4d37928414b56a211679'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_variable_value'
                        id: '3db3a5c469414c81adadbbae49545e98'
                        key: {
                            document_key: 'c5b3cf29731d465ca5d56804e5337c05'
                            variable: '53fb0f535320220002c6435723dc34ec'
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
                        table: 'sys_element_mapping'
                        id: '41df5d3596414652b077c261e7e0b3f5'
                        key: {
                            id: 'f956e4d3017946b7b7fd31eb95060b01'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '420c7add4cfc4cab9b525928af9df1a9'
                        key: {
                            document_key: '701c81f3edd34c768f1f99527c7a4e27'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '428182bb36974277beaa286530af0684'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '43deeb4c18e44c04a5d4b77d59cc53cc'
                        key: {
                            document_key: '701c81f3edd34c768f1f99527c7a4e27'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '462159069e3b469da1fc29544c53df5c'
                        key: {
                            document_key: '08819c5c4a3c433ea8fcf07f40ac1f33'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4734564290d649999714d81e6acc7174'
                        key: {
                            document_key: '02e36e59dd364f6398f6f3919c369f31'
                            variable: '52ed1e5b5360220002c6435723dc3421'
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
                        table: 'sys_variable_value'
                        id: '4b54683505e1453db9fdbfc67a3b8f08'
                        key: {
                            document_key: 'f956e4d3017946b7b7fd31eb95060b01'
                            variable: '53fb0f535320220002c6435723dc34ec'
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
                        table: 'sys_element_mapping'
                        id: '4f54dce5505c4903b7388df0bc16ab06'
                        key: {
                            id: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5004c3f818a24a9f87feb151a6fb86e2'
                        key: {
                            document_key: 'ea8bca3ce0144b11879ae5b3130917df'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '500f7906378143478043a6bae16592ce'
                        key: {
                            document_key: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            variable: '67400008676003007ba405225685efa4'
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
                        table: 'sys_element_mapping'
                        id: '5353e5d1443e4c5e9fc900f8086c45c3'
                        key: {
                            id: '04164bbdc4cd4815af12d1bf1a402c2e'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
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
                        table: 'sys_variable_value'
                        id: '58576323185348c89470ade7bd3cff49'
                        key: {
                            document_key: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '59047b240faf430aa0370f77a9ffa21a'
                        key: {
                            document_key: '08819c5c4a3c433ea8fcf07f40ac1f33'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_variable_value'
                        id: '5a79813c0a5649a096092cf2bed12c54'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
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
                        table: 'sys_element_mapping'
                        id: '5dfdd9cd199241dd93dd4dfe2ac043f6'
                        key: {
                            id: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5ebd384669e54362b26595de658f4e39'
                        key: {
                            document_key: '41be056a9fe941ef82acc27fbdf2c20f'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '62c4db4243254650a06961cc78060d82'
                        key: {
                            document_key: '1a65912e6cc04f29aeb2c1124d834687'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6300e23c2ff3413a8417e2287f55b41c'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_variable_value'
                        id: '6b0075cc669b4918b97edd731c2c5149'
                        key: {
                            document_key: 'f956e4d3017946b7b7fd31eb95060b01'
                            variable: '46dbcb535320220002c6435723dc3409'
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
                        table: 'sys_variable_value'
                        id: '6d73bb6895ce4af39aeb4be690f3d9f0'
                        key: {
                            document_key: 'b279511c732a4c53b613845391f36d1e'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e4a170747e44ee2b5dfe302fbb7695f'
                        key: {
                            document_key: '04164bbdc4cd4815af12d1bf1a402c2e'
                            variable: '52ed1e5b5360220002c6435723dc3421'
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
                        table: 'sys_variable_value'
                        id: '70be11f8977f4917b62ac0bdeee1cbfc'
                        key: {
                            document_key: 'ea8bca3ce0144b11879ae5b3130917df'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '764d214fbcb240c3b00d0d5f18c21891'
                        key: {
                            document_key: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '786277a9293c4823af2ea64a60f6a318'
                        key: {
                            id: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: '7a6335efe9c54373ad4fb25641f56ec3'
                        key: {
                            document_key: '701c81f3edd34c768f1f99527c7a4e27'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7bb9788ba3b641d19e751df232d8e86e'
                        key: {
                            document_key: '04164bbdc4cd4815af12d1bf1a402c2e'
                            variable: '6aad5a575360220002c6435723dc34b0'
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
                        table: 'sys_variable_value'
                        id: '7f55bddf7e0e44e28662727caa19544d'
                        key: {
                            document_key: '1a65912e6cc04f29aeb2c1124d834687'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '818fc09ccffe44b29313822dd15a9362'
                        key: {
                            document_key: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '823b12ed8cc145c28d0e57bb017a4009'
                        key: {
                            document_key: '02e36e59dd364f6398f6f3919c369f31'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85080867453546b4a7b8da109c076a58'
                        key: {
                            document_key: '41be056a9fe941ef82acc27fbdf2c20f'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '853d3bc0ae23407f93970a3092146044'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_variable_value'
                        id: '8a2fc826211145119e3235adc98846a4'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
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
                        table: 'sys_variable_value'
                        id: '8ce594e80eb743c893ca15e8b83e747a'
                        key: {
                            document_key: '08819c5c4a3c433ea8fcf07f40ac1f33'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e7850b22778491c8953ba20bb065605'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_variable_value'
                        id: '908bb44cdaf14bc3ac300045caa579aa'
                        key: {
                            document_key: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '915207a72f6e487498e02e3962dde679'
                        key: {
                            document_key: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            variable: '52ed1e5b5360220002c6435723dc3421'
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
                        table: 'sys_element_mapping'
                        id: '930ef0d97ab54c15add222a7bcc80f86'
                        key: {
                            id: '1a65912e6cc04f29aeb2c1124d834687'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: '97b69cb99fd74c01b8dc1a1cbf8a3ca6'
                        key: {
                            document_key: 'b279511c732a4c53b613845391f36d1e'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '98b020a1407e478ba8693d39716f77bd'
                        key: {
                            document_key: '04164bbdc4cd4815af12d1bf1a402c2e'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b9013ea976648678c3522278e99e03a'
                        key: {
                            document_key: '41be056a9fe941ef82acc27fbdf2c20f'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9bd32327cbae4a009eafe817f37173a3'
                        key: {
                            id: '00f21144f1ed4d37928414b56a211679'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: '9e3c5fb4b52c43a0b3440b758ca3c0c0'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_variable_value'
                        id: 'a584d195adb04669bc86ccd978ca2d93'
                        key: {
                            document_key: '701c81f3edd34c768f1f99527c7a4e27'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a6562de973864b4c8e273b77c42152af'
                        key: {
                            document_key: 'c5b3cf29731d465ca5d56804e5337c05'
                            variable: '334b7bb7675003007ba405225685ef72'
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
                        table: 'sys_variable_value'
                        id: 'aaa404dac8ba4e8eab1ad78973823b19'
                        key: {
                            document_key: 'c945ab8f2fc645cdb6ee7d011416d31f'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'abb6fb5fe2dc4c72b9cce04f6f20fc52'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_variable_value'
                        id: 'af59df1ebd284975aeee97992df75cb5'
                        key: {
                            document_key: '00f21144f1ed4d37928414b56a211679'
                            variable: '90144b535320220002c6435723dc3488'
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
                        table: 'sys_variable_value'
                        id: 'b4ec489e553c4fa09ecf8c0c524d01f4'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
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
                        table: 'sys_variable_value'
                        id: 'bb993634dd39429a9b792f49fac8640f'
                        key: {
                            document_key: '00f21144f1ed4d37928414b56a211679'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc1165b3af91492cb6aca1a71099fc02'
                        key: {
                            document_key: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc764d75a2a3435b92e491ad3b419895'
                        key: {
                            document_key: 'c945ab8f2fc645cdb6ee7d011416d31f'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bd158b77f29745308f3e4eaca4fcf533'
                        key: {
                            document_key: 'ea8bca3ce0144b11879ae5b3130917df'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bf0885bdb32448d7a6d20024b45b82bb'
                        key: {
                            document_key: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_element_mapping'
                        id: 'bff2bbef5d3b430ab669fd5a39daefbe'
                        key: {
                            id: '41be056a9fe941ef82acc27fbdf2c20f'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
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
                        table: 'sys_variable_value'
                        id: 'c5e1861b4e834ec0978651e9e5971967'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c6895a0306f14a038e396e96283f1b31'
                        key: {
                            document_key: '701c81f3edd34c768f1f99527c7a4e27'
                            variable: '501c8f535320220002c6435723dc34da'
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
                        table: 'sys_variable_value'
                        id: 'c8287b6bdc3d4e179b5a3714048bed07'
                        key: {
                            document_key: 'f956e4d3017946b7b7fd31eb95060b01'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c8bd97a1686e40adb1c5c034de62276c'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c8dfcb397a6f43adac57b4604879aab7'
                        key: {
                            document_key: '41be056a9fe941ef82acc27fbdf2c20f'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'caeea7d758f14aae97026107b6afdcce'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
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
                        table: 'sys_variable_value'
                        id: 'd038542cc8af4ff6a5f976f5856ab7e3'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_variable_value'
                        id: 'd37464aacee14303b0ff34d118940234'
                        key: {
                            document_key: 'b279511c732a4c53b613845391f36d1e'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd43ae23f5a4e463eba1072ef8a46b3a0'
                        key: {
                            document_key: '73ddaaf3c6cd41f59583f91708e3c3ac'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd47f2f70696e46a99616d089f6fca20a'
                        key: {
                            document_key: 'ea8bca3ce0144b11879ae5b3130917df'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd4f1678924a84efd86140458c7ec484d'
                        key: {
                            id: 'ea8bca3ce0144b11879ae5b3130917df'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: 'd5d9418cb1fa48b2a11f6993e43c7b73'
                        key: {
                            document_key: 'c945ab8f2fc645cdb6ee7d011416d31f'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: 'dd1b37a3ad1f4a8da45b1a4e03f13c45'
                        key: {
                            document_key: 'b279511c732a4c53b613845391f36d1e'
                            variable: '6aad5a575360220002c6435723dc34b0'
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
                        table: 'sys_variable_value'
                        id: 'e04d3f90544a44188e98b8b6a98da294'
                        key: {
                            document_key: 'c5b3cf29731d465ca5d56804e5337c05'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e08199cf6e6744e9890de6480c361054'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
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
                        table: 'sys_element_mapping'
                        id: 'e347b0a5bf244a5dbdbb6cb878cd1c2d'
                        key: {
                            id: 'c945ab8f2fc645cdb6ee7d011416d31f'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: 'e4649a65f91e46f88dad87ebcac602f2'
                        key: {
                            document_key: 'db72f6e91ac041a395b2a780189ca51a'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_element_mapping'
                        id: 'e6ee08619461458b978c32519d7ef736'
                        key: {
                            id: '02e36e59dd364f6398f6f3919c369f31'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e707f6f18c0142b5a1cf4c9922fa0fbc'
                        key: {
                            document_key: '1a65912e6cc04f29aeb2c1124d834687'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea4c6c56caf345e7b7e7435227e0933b'
                        key: {
                            document_key: 'c188d73158cb49c9999852faaf031493'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ebd85c6801e24124aca319e6e9fcb54d'
                        key: {
                            document_key: 'f956e4d3017946b7b7fd31eb95060b01'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ecbab1840eeb4be1ac56f7cc9e7f3164'
                        key: {
                            document_key: '93fb2d5f14d24d6f96c682e5e0105bd1'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed1c2bab76c54d7b838a548e1e91afb3'
                        key: {
                            document_key: '08819c5c4a3c433ea8fcf07f40ac1f33'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee4058076a154e19930a11c3522c6097'
                        key: {
                            document_key: '00f21144f1ed4d37928414b56a211679'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'eea403b93dd44e9ca92c79e31fe0be3f'
                        key: {
                            id: '08819c5c4a3c433ea8fcf07f40ac1f33'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: 'f50333e79c7b4c8e86904c3965ab48a4'
                        key: {
                            document_key: '3dfe461f83fe4d4b8a17c39dbfdb8d80'
                            variable: '90144b535320220002c6435723dc3488'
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
                        table: 'sys_variable_value'
                        id: 'f7914bee6ac94004808b8321e8e2a90b'
                        key: {
                            document_key: '2803d36d0d0e47468023375877c90d96'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fa880e0d372f46bdb5e6362b3ba8477f'
                        key: {
                            document_key: '02e36e59dd364f6398f6f3919c369f31'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fb92a158f2584f06983e0e41738f5236'
                        key: {
                            id: '701c81f3edd34c768f1f99527c7a4e27'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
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
