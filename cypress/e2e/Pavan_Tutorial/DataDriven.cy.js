describe("My Fixture Suites", () => {

  it("OrangeHrm login", () => {

    cy.fixture('orangeHrm2').then((data) => {

      cy.wrap(data).each((userdata) => {

        // Always start from login page
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        cy.get("input[name='username']").clear().type(userdata.username)
        cy.get("input[name='password']").clear().type(userdata.password)
        cy.get("button[type='submit']").click()

        if (userdata.username === 'Admin' && userdata.password === 'admin123') {

          cy.get(".oxd-topbar-header-breadcrumb-module")
            .should('have.text', userdata.expected)

          // logout
          cy.get('.oxd-userdropdown-tab > .oxd-icon').click()
          cy.contains('Logout').click()

        } else {

          cy.get(".oxd-alert-content-text")
            .should("have.text", userdata.expected)
        }

      })
    })
  })
})

