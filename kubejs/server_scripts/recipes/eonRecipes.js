//priority: 200
// Reverse Eon Recipes
//requires: dimension_suitcase

ServerEvents.recipes(event => {

    const remove = [
        'dimension_suitcase:dimension_portal',
        'dimension_suitcase:suitcase_handbook'
    ]

    remove.forEach(item => {
        event.remove({ output: item })
    })

    event.shaped(
        Item.of('desecratedcore:knowledge_fruit'),
        [
            'ABA',
            'CDE',
            'AFA'
        ],
        {
            A: 'butchery:themightymeatball',
            E: 'desecratedcore:artificial_life',
            B: 'desecratedcore:enlightened_chrysalis',
            C: 'desecratedcore:primordial_life',
            D: 'desecratedcore:macabre_heart',
            F: 'desecratedcore:bloody_whisper'
        }
    )

    event.shaped(
        Item.of('desecratedcore:knowledge_fruit'),
        [
            'ABA',
            'CDE',
            'AFA'
        ],
        {
            A: 'butchery:themightymeatball',
            E: 'desecratedcore:artificial_life',
            B: 'desecratedcore:enlightened_chrysalis',
            C: 'desecratedcore:primordial_life',
            D: 'desecratedcore:overflowing_red',
            F: 'desecratedcore:bloody_whisper'
        }
    )

    event.shaped(
        Item.of('desecratedcore:overflowing_red'),
        [
            'ABC',
            'BDB',
            'EBF'
        ],
        {
            A: 'desecratedcore:all_node',
            C: 'reliquary:witherless_rose',
            B: 'bloodmagic:weakbloodorb',
            E: 'otherverse:cinnabar',
            F: 'modestmining:valkyrium_ingot',
            D: 'desecratedcore:mana_apple'
        }
    ).keepIngredient('reliquary:witherless_rose').replaceIngredient('bloodmagic:weakbloodorb', 'biomancy:stone_powder')

    event.shapeless(
        Item.of('desecratedcore:mana_apple'),
        [
            '#desecrated:mana_condenser',
            'desecratedcore:macabre_heart',
            'minecraft:enchanted_golden_apple',
            'otherverse:quicksilver',
            'otherverse:quicksilver',
            'otherverse:quicksilver',
            'otherverse:quicksilver',
            'otherverse:quicksilver',
            'otherverse:quicksilver'
        ]
    ).keepIngredient('#desecrated:mana_condenser').keepIngredient('desecratedcore:macabre_heart')

})