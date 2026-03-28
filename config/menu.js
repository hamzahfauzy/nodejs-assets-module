export default {
    assets: {
        label: "Assets",
        icon: "box",
        permissions: ["assets.list",'asset_movements.list'],
        activeState:['/assets','/asset-movements'],
        children: {
            list: {
                label: 'Lists',
                route: '/assets',
                permission: "assets.list",
                activeState:['/assets'],
            },
            movements: {
                label: 'Movements',
                route: '/asset-movements',
                permission: "asset_movements.list",
                activeState:['/asset-movements'],
            },
        }
    },
}