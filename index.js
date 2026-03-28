import assets from "./databases/model/assets.js"
import asset_movements from "./databases/model/asset_movements.js"
import menu from './config/menu.js'
import page from './config/page.js'

const tables = {
    assets,
    asset_movements
}

export default {
    // context {register, ui, db}
    init(context){
        for(const m in menu) {
            context.ui.registerMenu(m, menu[m])
        }

        for(const p in page) {
            context.ui.registerPage(p, page[p])
        }
        
        for(const t in tables){
            context.register.table(tables[t].name, tables[t])
        }

        context.register.migration('assets', 'app/assets/databases/migrations')

    }
}