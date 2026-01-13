package com.rics.liveness

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import com.rics.ui.main.LivenessFragment
import android.annotation.SuppressLint
import android.content.pm.ActivityInfo
import android.util.Log
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.flowWithLifecycle
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.flow.launchIn
import kotlinx.coroutines.flow.onEach
import ru.visionlabs.sdk.lunacore.LunaID
import com.rics.R

class LivenessActivity : AppCompatActivity() {
    @SuppressLint("SourceLockedOrientationActivity")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
        enableEdgeToEdge()
        setContentView(R.layout.activity_liveness)

        val cameraMode = intent.getStringExtra("CAMERA_MODE") ?: "DEFAULT"

        if (savedInstanceState == null) {
            val fragment = LivenessFragment.newInstance()
            supportFragmentManager.beginTransaction()
                .replace(R.id.containerLiveness, fragment)
                .commitNow()

            fragment.setCameraMode(cameraMode)
        }

        LunaID.engineInitStatus
            .flowWithLifecycle(lifecycle, Lifecycle.State.STARTED)
            .onEach {
                when (it) {
                    is LunaID.EngineInitStatus.NotInitialized -> {
                        Log.d("LunaID", "Engine not initialized yet")
                    }
                    is LunaID.EngineInitStatus.InProgress ->
                        Log.d("LunaID", "Engine init in progress")

                    is LunaID.EngineInitStatus.Success ->
                        Log.d("LunaID", "Engine initialized")

                    is LunaID.EngineInitStatus.Failure -> {
                        Log.e("LunaID", it.cause?.message ?: "Unknown error")
                        finish()
                    }
                }
            }.flowOn(Dispatchers.Main)
            .launchIn(lifecycleScope)
    }
}