try {
    var path = context.getVariable("proxy.pathsuffix"); // e.g. /api/v2/pet/3 or /pet/3

    if (path) {
        var parts = path.split("/");

        var id = null;

        // Find "pet" in path and take next segment as id
        for (var i = 0; i < parts.length; i++) {
            if (parts[i] === "pet" && i + 1 < parts.length) {
                id = parts[i + 1];
                break;
            }
        }

        // If no id after /pet → do nothing
        if (!id) {
            // skip validation
        } else {
            // Validate numeric
            if (!/^\d+$/.test(id)) {
                context.setVariable("js.validation.error", "true");
                context.setVariable("js.validation.code", "400");
                context.setVariable("js.validation.message", "Invalid pet id: must be a number");
            } else {
                context.setVariable("js.validation.error", "false");
                context.setVariable("validated.pet.id", id);
            }
        }
    }

} catch (e) {
    context.setVariable("js.validation.error", "true");
    context.setVariable("js.validation.code", "500");
    context.setVariable("js.validation.message", "Internal validation error");
}