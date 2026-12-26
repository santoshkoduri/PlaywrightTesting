//Test Data and Objects
import{Page, expect} from '@playwright/test'
export class Global{
    constructor(public page: Page){
        
    }
    public url: string = 'https://sureshitacademy.in/EBanking_build1/'
    public personalbanking: string = "//a[text()='Admin']"
    public username: string = "admin"
    public password: string =  'admin'
    public textbox_login_name: string = "//input[@placeholder='Enter Username']"
    public textbox_login_password: string = "//input[@placeholder='Enter Password']"
    public button_submit: string = "//input[@value='Login']"
    public Employees_dropdown = "//*[@id='bs-example-navbar-collapse-1']/ul/li[3]/a"
    public Add_newemp = "Add Employee"
    public dropdown = "#BranchID"
    public ID = "//input[@name='EmployeeID']"
    
}