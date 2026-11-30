 try {
    // Read backend response body
    var body = response.content;
    var input = JSON.parse(body);

    // Build filtered response
    var output = {
        id: input.id,
        name: input.name,
        category: input.category,
        photoUrls: input.photoUrls
    };

    // Replace response body
    context.setVariable("response.content", JSON.stringify(output));
    context.setVariable("response.header.Content-Type", "application/json");

} catch (e) {
    context.setVariable("response.content", JSON.stringify({
        error: "Invalid JSON response",
        message: e.message
    }));
}