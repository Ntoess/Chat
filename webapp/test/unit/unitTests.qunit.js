/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"testui5version/project8/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
