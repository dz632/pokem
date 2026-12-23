gdjs._21507_37329_24065_32467_31639Code = {};
gdjs._21507_37329_24065_32467_31639Code.localVariables = [];
gdjs._21507_37329_24065_32467_31639Code.idToCallbackMap = new Map();
gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects1= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects2= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects1= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects2= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects1= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects2= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects1= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects2= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects1= [];
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects2= [];


gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects1});
gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects1});
gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects1});
gdjs._21507_37329_24065_32467_31639Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSpriteObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "宝贝龙吃金币", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._21507_37329_24065_32467_31639Code.mapOfGDgdjs_9546_959521507_959537329_959524065_959532467_959531639Code_9546GDNewSprite3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ui界面", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "青木森一 - 残念.mp3", false, 60, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._21507_37329_24065_32467_31639Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects2.length = 0;

gdjs._21507_37329_24065_32467_31639Code.eventsList0(runtimeScene);
gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewTextObjects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSpriteObjects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite2Objects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite3Objects2.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects1.length = 0;
gdjs._21507_37329_24065_32467_31639Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_21507_37329_24065_32467_31639Code'] = gdjs._21507_37329_24065_32467_31639Code;
