import { Global } from "./Global"

//Reusable Functions / Menthods related to whole application
export class General extends Global{
    async openApplication(){
        await this.page.goto(this.url)  
        console.log('Application Opened')
        await this.page.locator(this.personalbanking).click()
        console.log('Navigated to Personal Banking')
    }
    async login(){
        await this.page.locator(this.textbox_login_name).fill(this.username)
        await this.page.locator(this.textbox_login_password).fill(this.password)
        await this.page.locator(this.button_submit).click()
        console.log('Login Completed')
    }
    async waitstatement(){
        await this.page.waitForTimeout(3600)
    }
    async AddNewEmployee(){
        await this.page.locator(this.Employees_dropdown).click()
        await this.page.getByText(this.Add_newemp).click()
    }
    async BranchSelection(){
        await this.page.locator(this.dropdown).selectOption('Future City, 912345')
        console.log('Branch Selected Successfully')
        await this.page.locator(this.ID).hover()
    }

}