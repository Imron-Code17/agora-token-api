const AccessToken = require('./AccessToken').AccessToken;
const Priviledges = require('./AccessToken').priviledges;

const Role = {
    ATTENDEE: 0,
    PUBLISHER: 1,
    SUBSCRIBER: 2,
    ADMIN: 101
};

class RtcTokenBuilder {
    static buildTokenWithUid(appID, appCertificate, channelName, uid, role, privilegeExpiredTs) {
        return this.buildTokenWithAccount(appID, appCertificate, channelName, uid, role, privilegeExpiredTs);
    }

    static buildTokenWithAccount(appID, appCertificate, channelName, account, role, privilegeExpiredTs) {
        // Validasi input
        if (!appID || !appCertificate) {
            throw new Error("App ID or Certificate is required");
        }

        if (!channelName) {
            throw new Error("Channel name is required");
        }

        this.key = new AccessToken(appID, appCertificate, channelName, account);
        this.key.addPriviledge(Priviledges.kJoinChannel, privilegeExpiredTs);

        if (role == Role.ATTENDEE || role == Role.PUBLISHER || role == Role.ADMIN) {
            this.key.addPriviledge(Priviledges.kPublishAudioStream, privilegeExpiredTs);
            this.key.addPriviledge(Priviledges.kPublishVideoStream, privilegeExpiredTs);
            this.key.addPriviledge(Priviledges.kPublishDataStream, privilegeExpiredTs);
        }

        return this.key.build();
    }
}

module.exports.RtcTokenBuilder = RtcTokenBuilder;
module.exports.Role = Role;