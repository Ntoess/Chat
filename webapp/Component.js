/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "jquery.sap.global",
        "sap/ui/core/UIComponent",
        "testui5version/project8/model/models",
        "sap/f/FlexibleColumnLayoutSemanticHelper",
        "sap/ui/Device",
        "sap/ui/model/json/JSONModel"
    ],
    function (jQuery, UIComponent, models, FlexibleColumnLayoutSemanticHelper, Device, JSONModel) {
        "use strict";

        return UIComponent.extend("testui5version.project8.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);

                var oModel = new JSONModel();
                this.setModel(oModel);

                // enable routing
                this.getRouter().initialize();

                // set the device model
                this.setModel(models.createDeviceModel(), "device");
            },
            createContent: function () {
                return sap.ui.view({
                    viewName: "testui5version.project8.view.App",
                    type: "XML"
                });
            },
            /**
         * Returns an instance of the semantic helper
         * @returns {sap.f.FlexibleColumnLayoutSemanticHelper} An instance of the semantic helper
         */
            getHelper: function () {
                var oFCL = this.getRootControl().byId("app"),
                    oParams = jQuery.sap.getUriParameters(),
                    oSettings = {
                        defaultTwoColumnLayoutType: sap.f.LayoutType.TwoColumnsMidExpanded,
                        mode: oParams.get("mode"),
                        initialColumnsCount: oParams.get("initial"),
                        maxColumnsCount: oParams.get("max")
                    };

                return FlexibleColumnLayoutSemanticHelper.getInstanceFor(oFCL, oSettings);
            }
        });
    }
);