sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/mvc/Controller",
    'sap/m/MessageToast'
], (JSONModel, Controller, MessageToast) => {
    "use strict";

    return Controller.extend("testui5version.project8.controller.Changecontract", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oModel = this.getOwnerComponent().getModel("oBusinessPartnerChatModel");

            this.oRouter.getRoute("RouteDetailBusinessPartner").attachPatternMatched(this._onChatSessionMatched, this);
            this.oRouter.getRoute("RouteDetailChat").attachPatternMatched(this._onChatSessionMatched, this);
        },

        _onChatSessionMatched: function (oEvent) {
            this._category = oEvent.getParameter("arguments").category || this._category;
            this._supplier = oEvent.getParameter("arguments").chatsession || this._chatsession || "0";
            this._product = oEvent.getParameter("arguments")._businesspartner || this._businesspartner || "0";
            this.getView().bindElement({
                path: "/chatSessions/" + this._chatsession,
                model: "oBusinessPartnerChatModel"
            });
        },
        onListItemPress: function (oEvent) {
            MessageToast.show('Item Pressed: ' + oEvent.getSource().getTitle());
        },

        onEditPress: function () {
            MessageToast.show('Reject Button Pressed');
        },

        onItemClose: function (oEvent) {
            var oItem = oEvent.getSource(),
                oList = oItem.getParent();

            oList.removeItem(oItem);

            MessageToast.show('Item Closed: ' + oEvent.getSource().getTitle());
        },

        onAcceptPress: function () {
            MessageToast.show('Accept Button Pressed');
        },

        

    });
});