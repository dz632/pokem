gdjs.ui_30028_38754Code = {};
gdjs.ui_30028_38754Code.localVariables = [];
gdjs.ui_30028_38754Code.idToCallbackMap = new Map();
gdjs.ui_30028_38754Code.GDNewSpriteObjects1= [];
gdjs.ui_30028_38754Code.GDNewSpriteObjects2= [];
gdjs.ui_30028_38754Code.GDNewSprite2Objects1= [];
gdjs.ui_30028_38754Code.GDNewSprite2Objects2= [];
gdjs.ui_30028_38754Code.GDNewSprite4Objects1= [];
gdjs.ui_30028_38754Code.GDNewSprite4Objects2= [];
gdjs.ui_30028_38754Code.GDNewSprite3Objects1= [];
gdjs.ui_30028_38754Code.GDNewSprite3Objects2= [];


gdjs.ui_30028_38754Code.mapOfGDgdjs_9546ui_959530028_959538754Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.ui_30028_38754Code.GDNewSpriteObjects1});
gdjs.ui_30028_38754Code.mapOfGDgdjs_9546ui_959530028_959538754Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.ui_30028_38754Code.GDNewSprite3Objects1});
gdjs.ui_30028_38754Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.ui_30028_38754Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ui_30028_38754Code.mapOfGDgdjs_9546ui_959530028_959538754Code_9546GDNewSpriteObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "宝贝龙吃金币", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.ui_30028_38754Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ui_30028_38754Code.mapOfGDgdjs_9546ui_959530028_959538754Code_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "佐藤仁美 - ホドモエシティ.mp3", true, 50, 1);
}
}

}


};

gdjs.ui_30028_38754Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ui_30028_38754Code.GDNewSpriteObjects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSpriteObjects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite2Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite2Objects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite4Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite4Objects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite3Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite3Objects2.length = 0;

gdjs.ui_30028_38754Code.eventsList0(runtimeScene);
gdjs.ui_30028_38754Code.GDNewSpriteObjects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSpriteObjects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite2Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite2Objects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite4Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite4Objects2.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite3Objects1.length = 0;
gdjs.ui_30028_38754Code.GDNewSprite3Objects2.length = 0;


return;

}

gdjs['ui_30028_38754Code'] = gdjs.ui_30028_38754Code;
