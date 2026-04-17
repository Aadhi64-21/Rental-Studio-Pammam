var APP_DATA = {
  "scenes": [
    {
      "id": "0-display-1",
      "name": "display 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.08301182099950921,
          "pitch": 0.15409129144144273,
          "rotation": 3.141592653589793,
          "target": "3-display-2"
        },
        {
          "yaw": 0.005859306549218957,
          "pitch": 0.024603983657373263,
          "rotation": 0,
          "target": "2-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-trial-room",
      "name": "trial room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.22079656980147,
          "pitch": 0.0839959597180453,
          "rotation": 0,
          "target": "3-display-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-reception",
      "name": "reception",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.393056911200123,
          "pitch": 0.15289102026018497,
          "rotation": 0,
          "target": "1-trial-room"
        },
        {
          "yaw": 3.135122590279172,
          "pitch": 0.1137463467816886,
          "rotation": 0,
          "target": "0-display-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-display-2",
      "name": "display 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.06553102453529647,
          "pitch": 0.1198666104557784,
          "rotation": 0,
          "target": "2-reception"
        },
        {
          "yaw": 0.19777069993889285,
          "pitch": 0.04936815272355233,
          "rotation": 0,
          "target": "1-trial-room"
        },
        {
          "yaw": 3.1193089224946604,
          "pitch": 0.09788228221836803,
          "rotation": 0,
          "target": "0-display-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Rental Studio",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
