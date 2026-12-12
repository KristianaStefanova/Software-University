function solve(input) {
    const n = Number(input[0]);

    const students = {};

    for (let i = 1; i <= n; i++) {
        const [name, spells, mana] = input[i].split('-');

        students[name] = {
            spells: spells.split(','),
            mana: Number(mana)
        };
    }

    let result = '';
    let index = n + 1;

    const actionType = {
        'Cast Spell': (name, spell, manaRequired) => {
            const student = students[name];

            if (
                student.spells.includes(spell) &&
                student.mana >= manaRequired &&
                student.mana > 0
            ) {
                student.mana -= manaRequired;

                result += `${name} successfully cast ${spell} and now has ${student.mana} mana!\n`;
            } else {
                result += `${name} cannot cast ${spell} due to lack of Spell or mana!\n`;
            }
        },

        'Meditate': (name, manaRecovered) => {
            const student = students[name];

            if (student.mana === 100) {
                result += `${name} is already at full mana!\n`;
            } else {
                const actualManaGained = Math.min(manaRecovered,100 - student.mana);

                student.mana += actualManaGained;

                result += `${name} meditated and recovered ${actualManaGained} mana!\n`;
            }
        },

        'Learn': (name, newSpell) => {
            const student = students[name];

            if (student.spells.includes(newSpell)) {
                result += `${name} already knows ${newSpell}.\n`;
            } else {
                student.spells.push(newSpell);

                result += `${name} has learned ${newSpell}!\n`;
            }
        }
    };

    while (input[index] !== 'Spell Concluded!') {
        const tokens = input[index].split(' * ');

        const action = tokens.shift();

        actionType[action](...tokens);

        index++;
    }

    for (const [name, student] of Object.entries(students)) {
        result += `Student: ${name}\n`;
        result += `- Spells: ${student.spells.join(', ')}\n`;
        result += `- Mana: ${student.mana}\n`;
    }

    console.log(result.trimEnd());
}

solve(([ 
"3", 
"Harry Potter-Lumos,Wingardium Leviosa-80", 
"Hermione Granger-Stupefy,Expecto Patronum-10", 
"Ron Weasley-Expelliarmus-60", 
"Cast Spell * Harry Potter * Wingardium Leviosa * 30", 
"Meditate * Hermione Granger * 20", 
"Meditate * Ron Weasley * 50", 
"Learn * Ron Weasley * Accio", 
"Cast Spell * Ron Weasley * Accio * 70", 
"Spell Concluded!"
]) )