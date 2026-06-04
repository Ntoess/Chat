sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    'sap/ui/model/Sorter',
    'sap/m/MessageBox'
], (JSONModel, Controller, Filter, FilterOperator, Sorter, MessageBox) => {
    "use strict";

    return Controller.extend("testui5version.project8.controller.Detailbusinesspartner", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oModel = this.getOwnerComponent().getModel();

            //this.oRouter.getRoute("detail").attachPatternMatched(this._onProductMatched, this);
            this.oRouter.getRoute("RouteDetailBusinessPartner").attachPatternMatched(this._onBusinesspartnerMatched, this);
            //this.oRouter.getRoute("detailDetailDetail").attachPatternMatched(this._onProductMatched, this);
        },
        _onBusinesspartnerMatched: function (oEvent) {
            var oTableSearchState;

            this._businesspartner = oEvent.getParameter("arguments").businesspartner || this._businesspartner;
            let sBusinesspartnerId = this.getOwnerComponent().getModel("oBusinessPartnerChatModel").getData().businessPartner[this._businesspartner].id;
            oTableSearchState = [new Filter("businessPartner", FilterOperator.Contains, sBusinesspartnerId)];
            this.getView().byId("chatSessionsTable").getBinding("items").filter(oTableSearchState, "Application");


            this._businesspartner = oEvent.getParameter("arguments").businesspartner || this._businesspartner || "0";
            this._category = oEvent.getParameter("arguments").category || this._category;

            this.getView().bindElement({
                path: "/businessPartner/" + this._businesspartner,
                model: "oBusinessPartnerChatModel"
            });

        },
        handleItemPress: function (oEvent) {
            //var chatSessionPath = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getPath();
            //this._chatSession = chatSessionPath.split("/").slice(-1).pop();
            this._chatSession = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getProperty("chatId");
            this._category = "Intern";
            this.oRouter.navTo("RouteDetailChat", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        },

        handleFullScreen: function () {
            var sNextLayout = this.oModel.getProperty("/actionButtonsInfo/midColumn/fullScreen");
            this.navigateToView(sNextLayout, "RouteDetailBusinessPartner");
        },
        handleExitFullScreen: function () {
            var sNextLayout = this.oModel.getProperty("/actionButtonsInfo/midColumn/exitFullScreen");
            this.navigateToView(sNextLayout, "RouteDetailBusinessPartner");
        },
        handleClose: function () {
            var sNextLayout = this.oModel.getProperty("/actionButtonsInfo/midColumn/closeColumn");
            this.navigateToView(sNextLayout, "RouteDetailBusinessPartnerSessions");
        },
        navigateToView: function (sNextLayout, sNextView) {
            this.oRouter.navTo(sNextView, { layout: sNextLayout, category: this._category, businesspartner: this._businesspartner });
        },
        handleContractPress: function (oEvent) {
            //var chatSessionPath = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getPath();
            //this._chatSession = chatSessionPath.split("/").slice(-1).pop();
            this._chatSession = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getProperty("chatId");
            this._category = "Intern";
            this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteChangeContract", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, contract: this._contract, chatsession: this._chatSession });
        },
        handleBusinessPartnerChangePress: function (oEvent) {
            this._chatSession = "111111"
            this._category = "Intern";
            this._businesspartner ="0000000";
            //this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteChangeBusinesspartner", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        },
        handleCreateContractPress: function(oEvent){
            this._chatSession = "111111"
            this._category = "Intern";
            this._businesspartner = "0000000";
            //this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteCreateContract", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        },
        handleCreateIncidentPress: function(oEvent){
            this._chatSession = "111111"
            this._category = "Intern";
            this._businesspartner = "0000000";
            //this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteCreateIncident", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        },
        handleCreatePaymentPress: function (oEvent) {
            this._chatSession = "111111"
            this._category = "Intern";
            this._businesspartner = "0000000";
            //this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteCreatePayment", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        },
        handleManageAppointmentPress: function (oEvent) {
            this._chatSession = "111111"
            this._category = "Intern";
            this._businesspartner = "0000000";
            //this._contract = oEvent.getSource().getCells()[0].getText();
            this.oRouter.navTo("RouteManageAppointment", { layout: sap.f.LayoutType.ThreeColumnsMidExpanded, category: this._category, businesspartner: this._businesspartner, chatsession: this._chatSession });
        }
    });
});