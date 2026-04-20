import{Page} from '@playwright/test'
export class loginpom{
    readonly page:Page;

    constructor(p:Page){
        this.page=p;
    }

    //locator
    elements={
        username : ()=> this.page.locator("#user-name"),
        password : ()=> this.page.locator("#password"),
        btn_login : ()=> this.page.locator("#login-button"),
        errorMSG : ()=> this.page.locator('[data-test="error"]'),
    }

    //les methodes ou les actions 
    async saisirUsername(u:string){
        await this.elements.username().fill(u)
    }

    async saisirPassword(p:string){
        await this.elements.password().fill(p)
    }

    async clicklogin(){
        await this.elements.btn_login().click()
    }

    getMessError(){
        return this.elements.errorMSG
    }
}