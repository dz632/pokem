gdjs._23453_36125_40857_20859_25104Code = {};
gdjs._23453_36125_40857_20859_25104Code.localVariables = [];
gdjs._23453_36125_40857_20859_25104Code.idToCallbackMap = new Map();
gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects1= [];
gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects2= [];
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects1= [];
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects2= [];


gdjs._23453_36125_40857_20859_25104Code.mapOfGDgdjs_9546_959523453_959536125_959540857_959520859_959525104Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects1});
gdjs._23453_36125_40857_20859_25104Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._23453_36125_40857_20859_25104Code.mapOfGDgdjs_9546_959523453_959536125_959540857_959520859_959525104Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ui界面", false);
}
}

}


};

gdjs._23453_36125_40857_20859_25104Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects1.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects2.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects1.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects2.length = 0;

gdjs._23453_36125_40857_20859_25104Code.eventsList0(runtimeScene);
gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects1.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSpriteObjects2.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects1.length = 0;
gdjs._23453_36125_40857_20859_25104Code.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['_23453_36125_40857_20859_25104Code'] = gdjs._23453_36125_40857_20859_25104Code;
