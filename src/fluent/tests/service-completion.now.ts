import { Test, TestSuite } from '@servicenow/sdk/core'

// Existing technician/speedcuber IDs are from generated/keys.ts; itil was read
// from the instance's Task state ACL. These tests assume an ITIL technician.
// ATF Create User expects role references/sys_ids rather than role names.
export const incompleteServiceCannotClose = Test(
    {
        $id: Now.ID['atf_incomplete_service_cannot_close'],
        name: 'Speedcube: incomplete service cannot close',
        description: 'A Clean & lube request missing test turns stays in WIP after attempted closure.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const user = atf.server.createUser({
            $id: Now.ID['atf_incomplete_create_user'],
            firstName: 'ATF',
            lastName: 'Incomplete Service',
            roles: [
                '043e6a82938d13d04808f1c21103d669',
                '8c3e6a82938d13d04808f1c21103d679',
                '282bf1fac6112285017366cb5f867469',
            ],
            impersonate: true,
        })
        const cube = atf.server.recordInsert({
            $id: Now.ID['atf_incomplete_create_cube'],
            table: 'x_escla_speedcub_1_speedcube',
            fieldValues: {
                name: 'ATF incomplete-service cube',
                owner: user.user,
                adjustable_magnets: true,
            },
            enforceSecurity: true,
        })
        const request = atf.server.recordInsert({
            $id: Now.ID['atf_incomplete_create_request'],
            table: 'x_escla_speedcub_1_service_request',
            fieldValues: {
                short_description: 'ATF: closure requires test turns',
                state: 2,
                speedcube: cube.record_id,
                service_type: 'clean_lube',
                cleaned: true,
                lubricated: true,
                test_turns_passed: false,
            },
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_incomplete_validate_setup'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=2^service_type=clean_lube^cleaned=true^lubricated=true^test_turns_passed=false',
            enforceSecurity: true,
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf_incomplete_attempt_close'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: { state: 3 },
            // Expect the BR to abort the save, then verify WIP persisted.
            assert: 'record_not_updated',
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_incomplete_validate_wip'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=2^cleaned=true^lubricated=true^test_turns_passed=false',
            enforceSecurity: true,
        })
    }
)

export const validServiceCloses = Test(
    {
        $id: Now.ID['atf_valid_service_closes'],
        name: 'Speedcube: valid service closes',
        description: 'Competition tune closes when every check and a tension setting are supplied; zero is valid.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const user = atf.server.createUser({
            $id: Now.ID['atf_valid_create_user'],
            firstName: 'ATF',
            lastName: 'Valid Service',
            roles: [
                '043e6a82938d13d04808f1c21103d669',
                '8c3e6a82938d13d04808f1c21103d679',
                '282bf1fac6112285017366cb5f867469',
            ],
            impersonate: true,
        })
        const cube = atf.server.recordInsert({
            $id: Now.ID['atf_valid_create_cube'],
            table: 'x_escla_speedcub_1_speedcube',
            fieldValues: {
                name: 'ATF competition-tune cube',
                owner: user.user,
                adjustable_magnets: true,
            },
            enforceSecurity: true,
        })
        const request = atf.server.recordInsert({
            $id: Now.ID['atf_valid_create_request'],
            table: 'x_escla_speedcub_1_service_request',
            fieldValues: {
                short_description: 'ATF: complete competition tune',
                state: 2,
                speedcube: cube.record_id,
                service_type: 'competition_tune',
                cleaned: true,
                lubricated: true,
                test_turns_passed: true,
                tension_setting: '0',
            },
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_valid_validate_setup'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=2^service_type=competition_tune^cleaned=true^lubricated=true^test_turns_passed=true^tension_setting=0',
            enforceSecurity: true,
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf_valid_close_request'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: { state: 3 },
            assert: 'record_successfully_updated',
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_valid_validate_closed'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=3^cleaned=true^lubricated=true^test_turns_passed=true^tension_setting=0',
            enforceSecurity: true,
        })
    }
)

export const incompatibleMagnetServiceCannotClose = Test(
    {
        $id: Now.ID['atf_incompatible_magnet_service_cannot_close'],
        name: 'Speedcube: incompatible magnet adjustment cannot close',
        description: 'Magnet adjustment stays in WIP for a cube without adjustable magnets, even with all checks supplied.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const user = atf.server.createUser({
            $id: Now.ID['atf_magnet_create_user'],
            firstName: 'ATF',
            lastName: 'Incompatible Magnets',
            roles: [
                '043e6a82938d13d04808f1c21103d669',
                '8c3e6a82938d13d04808f1c21103d679',
                '282bf1fac6112285017366cb5f867469',
            ],
            impersonate: true,
        })
        const cube = atf.server.recordInsert({
            $id: Now.ID['atf_magnet_create_cube'],
            table: 'x_escla_speedcub_1_speedcube',
            fieldValues: {
                name: 'ATF fixed-magnet cube',
                owner: user.user,
                adjustable_magnets: false,
            },
            enforceSecurity: true,
        })
        const request = atf.server.recordInsert({
            $id: Now.ID['atf_magnet_create_request'],
            table: 'x_escla_speedcub_1_service_request',
            fieldValues: {
                short_description: 'ATF: reject incompatible magnet adjustment',
                state: 2,
                speedcube: cube.record_id,
                service_type: 'magnet_adjustment',
                magnet_setting: '3',
                test_turns_passed: true,
            },
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_magnet_validate_setup'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=2^service_type=magnet_adjustment^magnet_setting=3^test_turns_passed=true',
            enforceSecurity: true,
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf_magnet_attempt_close'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: { state: 3 },
            // Expect the BR to abort the save, then verify WIP persisted.
            assert: 'record_not_updated',
            enforceSecurity: true,
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_magnet_validate_wip'],
            table: 'x_escla_speedcub_1_service_request',
            recordId: request.record_id,
            fieldValues: 'state=2^magnet_setting=3^test_turns_passed=true',
            enforceSecurity: true,
        })
    }
)

export const serviceCompletionSuite = TestSuite({
    $id: Now.ID['atf_service_completion_suite'],
    name: 'Speedcube Station - Service completion',
    description: 'Server-side regression tests for service completion through the business rule.',
    active: true,
    tests: [incompleteServiceCannotClose, validServiceCloses, incompatibleMagnetServiceCannotClose],
})
