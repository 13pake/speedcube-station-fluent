(function executeRule(current, previous) {
    // Keep the state guard even if the filter condition is later removed.
    if (current.getValue('state') !== '3') {
        return;
    }

    var result = new SpeedcubeServicePolicy().validateCompletion(current);
    if (result.valid) {
        return;
    }

    gs.addErrorMessage('Cannot close this service request as complete: ' +
        result.errors.join(' '));
    current.setAbortAction(true);
})(current, previous);