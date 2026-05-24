sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("testui5version.project8.controller.Master", {
        onInit() {
        },
        onListItemPress: function (oEvent) {
            /* var oNextUIState = this.getOwnerComponent().getHelper().getNextUIState(1),
                 productPath = oEvent.getSource().getBindingContext("oBusinessPartnerChatModel").getPath(),
                 product = productPath.split("/").slice(-1).pop();
 
             this.oRouter.navTo("detail", { layout: oNextUIState.layout, product: product }); */
            var sCategory = oEvent.getSource().getCells()[0].getTitle(),
                bPhone = this.getOwnerComponent().getModel().getProperty("/isPhone"),
                aBusinesspartner = this.getOwnerComponent().getModel("oBusinessPartnerChatModel").getData().businessPartner,
                iBusinesspartner = 0;

            for (var i = 0; i < aBusinesspartner.length; i++) {
                var oBusinesspartner = aBusinesspartner[i];

                if (oBusinesspartner.maincategory === sCategory) {
                    iBusinesspartner = i;
                    break;
                }
            }

            this.oRouter = this.getOwnerComponent().getRouter();

            if (bPhone) {
                this.oRouter.navTo("RouteDetailBusinessPartnerSessions", { layout: sap.f.LayoutType.OneColumn, category: sCategory });
            } else {
               // this.oRouter.navTo("detailDetail", { layout: sap.f.LayoutType.TwoColumnsMidExpanded, category: sCategory, product: iProduct });
                this.oRouter.navTo("RouteDetailBusinessPartner", { layout: sap.f.LayoutType.TwoColumnsMidExpanded, category: sCategory, businesspartner: iBusinesspartner });
            }

           
            
        }
    });
});