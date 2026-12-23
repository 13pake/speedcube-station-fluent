var SpeedcubeServicePolicy = Class.create();
SpeedcubeServicePolicy.prototype = {
    initialize: function() {},

    getRequiredChecks: function(serviceType) {
        switch (serviceType) {
            case 'clean_lube':
                return ['cleaned', 'lubricated', 'test_turns_passed'];
            case 'competition_tune':
                return ['cleaned', 'lubricated', 'tension_setting',
                    'test_turns_passed'];
            case 'magnet_adjustment':
                return ['magnet_setting', 'test_turns_passed'];
            default:
                return null;
        }
    },

    validateCompletion: function(request) {
        var errors = [];
        var serviceType = request.getValue('service_type');
        var requiredChecks = this.getRequiredChecks(serviceType);

        if (requiredChecks === null) {
            errors.push('Select a supported service type.');
        }

        // An empty or broken reference returns an invalid GlideRecord.
        var cube = request.getElement('speedcube').getRefRecord();
        if (!cube.isValidRecord()) {
            errors.push('Select an existing speedcube.');
        } else if (serviceType === 'magnet_adjustment' &&
                cube.getValue('adjustable_magnets') !== '1') {
            errors.push('This cube does not support magnet adjustment.');
        }

        var missingMessages = {
            cleaned: 'Mark cleaning complete.',
            lubricated: 'Mark lubrication complete.',
            test_turns_passed: 'Confirm smooth turns before returning the cube.',
            tension_setting: 'Record the tension setting.',
            magnet_setting: 'Record the magnet setting.'
        };

        if (requiredChecks !== null) {
            for (var i = 0; i < requiredChecks.length; i++) {
                var field = requiredChecks[i];
                var value = request.getValue(field);
                var complete;

                if (field === 'tension_setting' || field === 'magnet_setting') {
                    complete = /\S/.test(value || '');
                } else {
                    // getValue() returns booleans as '0' or '1' strings.
                    complete = value === '1';
                }

                if (!complete) {
                    errors.push(missingMessages[field]);
                }
            }
        }

        return {
            valid: errors.length === 0,
            errors: errors
        };
    },

    type: 'SpeedcubeServicePolicy'
};