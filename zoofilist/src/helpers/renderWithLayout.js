const ejs = require('ejs');
const path = require('path');

// Helper to render child content and push to layout
async function renderWithLayout(viewPath, viewData = {}, layoutPath = null) {
    layoutPath = layoutPath || '../views/admin/layout.ejs';

    // Create a new stack for footer scripts
    const customScripts = [];

    // Create a new stack for footer scripts
    const footerScripts = [];

    // Temporarily override the customScripts array to "push" content
    viewData.customScripts = customScripts;
    // Temporarily override the footerScripts array to "push" content
    viewData.footerScripts = footerScripts;
    // Render the child view
    const content = await ejs.renderFile(path.join(__dirname, viewPath), viewData);


    // Render the layout, passing in the content and the pushed footerScripts
    return ejs.renderFile(path.join(__dirname, layoutPath), {
        ...viewData,
        body: content,
        footerScripts
    });
}


async function renderContent(viewPath, viewData = {}, layoutPath = null) {
    layoutPath = layoutPath || '../views/admin/layout.ejs';

    // Create a new stack for footer scripts
    const customScripts = [];

    // Create a new stack for footer scripts
    const footerScripts = [];

    // Temporarily override the customScripts array to "push" content
    viewData.customScripts = customScripts;
    // Temporarily override the footerScripts array to "push" content
    viewData.footerScripts = footerScripts;
    // Render the child view
    return ejs.renderFile(path.join(__dirname, viewPath), viewData);
}

module.exports = { renderWithLayout, renderContent };
