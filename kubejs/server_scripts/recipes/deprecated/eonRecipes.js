//priority: 200
// Reverse Eon Recipes
//requires: reverseeon
//deprecated since 1.4.0

ServerEvents.recipes(event => {

    const remove = [
        'reverseeon:dimension_portal',
        'reverseeon:myth_mural'
    ]

    remove.forEach(item => {
        event.remove({ output: item })
    })

    event.shaped(
        Item.of('reverseeon:myth_mural'),
        [
            'AAA',
            'ABA',
            'ACA'
        ],
        {
            B: 'reverseeon:french_blue',
            C: 'minecraft:elytra',
            A: 'minecraft:painting'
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
            A: 'desecratedcore:overflowing_red',
            E: 'desecratedcore:artificial_life',
            B: 'desecratedcore:enlightened_chrysalis',
            C: 'desecratedcore:primordial_life',
            D: 'desecratedcore:macabre_heart',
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
            B: 'reverseeon:french_blue',
            E: 'otherverse:cinnabar',
            F: 'modestmining:valkyrium_ingot',
            D: 'desecratedcore:mana_apple'
        }
    )
})