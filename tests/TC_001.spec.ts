import{test} from '@playwright/test'
import { General } from '../lib/General'

test('TestCase 001', async({page})=>{
    let obj = new General(page)
    await obj.openApplication()
    await obj.login()
    await obj.waitstatement()
    await obj.AddNewEmployee()
    await obj.BranchSelection()
    await obj.waitstatement() 
})