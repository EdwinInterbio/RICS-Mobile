package com.rics.bridge

import android.content.Intent
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.rics.liveness.LivenessActivity

class LivenessModule(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "LivenessModule"

    companion object {
        private var instance: LivenessModule? = null

        fun sendImageBase64ToReact(base64: String) {
            instance?.reactApplicationContext
                ?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                ?.emit("onLivenessImageReady", base64)
        }
    }

    init {
        instance = this
    }

    @ReactMethod
    fun addListener(eventName: String) {
        // tidak perlu implementasi
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        // tidak perlu implementasi
    }

    @ReactMethod
    fun openLiveness(mode: String) {
        val activity = reactApplicationContext.currentActivity
            ?: throw IllegalStateException("Activity is null")
        val intent = Intent(activity, LivenessActivity::class.java)
        intent.putExtra("CAMERA_MODE", mode)
        activity.startActivity(intent)
    }
}
