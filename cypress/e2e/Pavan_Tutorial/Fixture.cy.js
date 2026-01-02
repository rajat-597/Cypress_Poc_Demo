describe("My Fixture Suites", () => {
    it.skip("OrangeHrm login", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.get("input[name = 'username']").type("Admin")
        cy.get("input[name = 'password']").type("admin123")
        cy.get("button[type = 'submit']").click()
        cy.get(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module").should('have.text','Dashboard')
    })

    it.skip("OrangeHrm login - using Fixture", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.fixture('orangeHrm').then((data) =>{
            cy.get("input[name = 'username']").type(data.username)
            cy.get("input[name = 'password']").type(data.password)
            cy.get("button[type = 'submit']").click()
            cy.get(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module").should('have.text',data.expected)

        })

    })    

    it("OrangeHrm login - using Fixture global setup", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
            cy.get("input[name = 'username']").type(userdata.username)
            cy.get("input[name = 'password']").type(userdata.password)
            cy.get("button[type = 'submit']").click()
            cy.get(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module").should('have.text',userdata.expected)

        })    

    // making data usage global
    let userdata
    before(() => {
        cy.fixture('orangeHrm').then((data) => {
            userdata = data;
        })
    })

})