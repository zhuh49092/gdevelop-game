gdjs.MapsceneCode = {};
gdjs.MapsceneCode.localVariables = [];
gdjs.MapsceneCode.GDboxpenguinObjects1= [];
gdjs.MapsceneCode.GDboxpenguinObjects2= [];


gdjs.MapsceneCode.mapOfGDgdjs_9546MapsceneCode_9546GDboxpenguinObjects1Objects = Hashtable.newFrom({"boxpenguin": gdjs.MapsceneCode.GDboxpenguinObjects1});
gdjs.MapsceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("boxpenguin"), gdjs.MapsceneCode.GDboxpenguinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MapsceneCode.mapOfGDgdjs_9546MapsceneCode_9546GDboxpenguinObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.openURL("https://docs.google.com/forms/d/e/1FAIpQLSc-A6yaMyfZtcc353OgHu802UofxUIbMsZb7JlO7-WbFBxfog/viewform?usp=pp_url&entry.1129420471=penguin", runtimeScene);
}}

}


};

gdjs.MapsceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MapsceneCode.GDboxpenguinObjects1.length = 0;
gdjs.MapsceneCode.GDboxpenguinObjects2.length = 0;

gdjs.MapsceneCode.eventsList0(runtimeScene);
gdjs.MapsceneCode.GDboxpenguinObjects1.length = 0;
gdjs.MapsceneCode.GDboxpenguinObjects2.length = 0;


return;

}

gdjs['MapsceneCode'] = gdjs.MapsceneCode;
