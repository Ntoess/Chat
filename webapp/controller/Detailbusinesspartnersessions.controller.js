sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    'sap/ui/model/Sorter',
    'sap/m/MessageBox'
], (JSONModel, Controller, Filter, FilterOperator, Sorter, MessageBox) => {
    "use strict";

    return Controller.extend("testui5version.project8.controller.Detailbusinesspartnersessions", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this._bDescendingSort = false;

            this.oRouter.getRoute("RouteDetailBusinessPartner").attachPatternMatched(this._onCategoryMatched, this);
            this.oRouter.getRoute("RouteDetailBusinessPartnerSessions").attachPatternMatched(this._onCategoryMatched, this);
            this.oRouter.getRoute("RouteDetailChat").attachPatternMatched(this._onCategoryMatched, this);
        },

        _onCategoryMatched: function (oEvent) {
            /*this._businesspartner = oEvent.getParameter("arguments").businesspartner || this._businesspartner || "0";
            this._category = oEvent.getParameter("arguments").category || this._category;

            this.getView().bindElement({
                path: "/businessPartner/" + this._businesspartner,
                model: "oBusinessPartnerChatModel"
            });*/


            var oTableSearchState;

            this._category = oEvent.getParameter("arguments").category || this._category;
            oTableSearchState = [new Filter("maincategory", FilterOperator.Contains, this._category)];
            this.getView().byId("businessPartnerChatTable").getBinding("items").filter(oTableSearchState, "Application");

        },

        onListItemPress: function (oEvent) {
            var businessPartnerPath = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getPath(),
                businessPartnerPath = businessPartnerPath.split("/").slice(-1).pop();

            this.oRouter.navTo("RouteDetailBusinessPartner", { layout: sap.f.LayoutType.TwoColumnsMidExpanded, category: this._category, businesspartner: businessPartnerPath });
        },

    });
});