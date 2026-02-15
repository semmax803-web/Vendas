// status.js
const { ActivityType } = require('discord.js');

module.exports = {
    name: 'status',
    description: 'Muda o status do bot',
    async execute(message, args, client) {

        if (!args[0]) {
            return message.reply('Escolha um status: online, idle, dnd ou invisible');
        }

        const status = args[0].toLowerCase();

        const statusList = ['online', 'idle', 'dnd', 'invisible'];

        if (!statusList.includes(status)) {
            return message.reply('Status inválido! Use: online, idle, dnd ou invisible');
        }

        try {
            client.user.setPresence({
                status: status
            });

            message.reply(`Status alterado para: ${status}`);
        } catch (error) {
            console.error(error);
            message.reply('Erro ao alterar o status.');
        }
    }
};
