window.RESULTS = {
  "dataset": {
    "name": "Car Price Prediction",
    "source": "https://www.kaggle.com/datasets/hellbuoy/car-price-prediction",
    "n_total": 205,
    "n_test": 41,
    "train_sizes": [
      40,
      80,
      120,
      164
    ],
    "random_state": 0,
    "features": [
      "symboling",
      "wheelbase",
      "carlength",
      "carwidth",
      "carheight",
      "curbweight",
      "cylindernumber",
      "enginesize",
      "boreratio",
      "stroke",
      "compressionratio",
      "horsepower",
      "peakrpm",
      "citympg",
      "highwaympg",
      "brand",
      "fueltype",
      "aspiration",
      "doornumber",
      "carbody",
      "drivewheel",
      "enginelocation",
      "enginetype",
      "fuelsystem"
    ],
    "feature_info": [
      {
        "name": "symboling",
        "type": "numeric",
        "corr": -0.08
      },
      {
        "name": "wheelbase",
        "type": "numeric",
        "corr": 0.5778
      },
      {
        "name": "carlength",
        "type": "numeric",
        "corr": 0.6829
      },
      {
        "name": "carwidth",
        "type": "numeric",
        "corr": 0.7593
      },
      {
        "name": "carheight",
        "type": "numeric",
        "corr": 0.1193
      },
      {
        "name": "curbweight",
        "type": "numeric",
        "corr": 0.8353
      },
      {
        "name": "cylindernumber",
        "type": "numeric",
        "corr": 0.7183
      },
      {
        "name": "enginesize",
        "type": "numeric",
        "corr": 0.8741
      },
      {
        "name": "boreratio",
        "type": "numeric",
        "corr": 0.5532
      },
      {
        "name": "stroke",
        "type": "numeric",
        "corr": 0.0794
      },
      {
        "name": "compressionratio",
        "type": "numeric",
        "corr": 0.068
      },
      {
        "name": "horsepower",
        "type": "numeric",
        "corr": 0.8081
      },
      {
        "name": "peakrpm",
        "type": "numeric",
        "corr": -0.0853
      },
      {
        "name": "citympg",
        "type": "numeric",
        "corr": -0.6858
      },
      {
        "name": "highwaympg",
        "type": "numeric",
        "corr": -0.6976
      },
      {
        "name": "brand",
        "type": "categorical",
        "levels": 22
      },
      {
        "name": "fueltype",
        "type": "categorical",
        "levels": 2
      },
      {
        "name": "aspiration",
        "type": "categorical",
        "levels": 2
      },
      {
        "name": "doornumber",
        "type": "categorical",
        "levels": 2
      },
      {
        "name": "carbody",
        "type": "categorical",
        "levels": 5
      },
      {
        "name": "drivewheel",
        "type": "categorical",
        "levels": 3
      },
      {
        "name": "enginelocation",
        "type": "categorical",
        "levels": 2
      },
      {
        "name": "enginetype",
        "type": "categorical",
        "levels": 7
      },
      {
        "name": "fuelsystem",
        "type": "categorical",
        "levels": 8
      }
    ],
    "target": "price",
    "sklearn": "1.9.0"
  },
  "test_samples": [
    {
      "index": 52,
      "name": "mazda rx2 coupe",
      "brand": "mazda",
      "carbody": "hatchback",
      "enginesize": 91,
      "horsepower": 68,
      "actual": 6795.0
    },
    {
      "index": 181,
      "name": "toyouta tercel",
      "brand": "toyota",
      "carbody": "wagon",
      "enginesize": 161,
      "horsepower": 156,
      "actual": 15750.0
    },
    {
      "index": 5,
      "name": "audi fox",
      "brand": "audi",
      "carbody": "sedan",
      "enginesize": 136,
      "horsepower": 110,
      "actual": 15250.0
    },
    {
      "index": 18,
      "name": "chevrolet impala",
      "brand": "chevrolet",
      "carbody": "hatchback",
      "enginesize": 61,
      "horsepower": 48,
      "actual": 5151.0
    },
    {
      "index": 188,
      "name": "volkswagen dasher",
      "brand": "volkswagen",
      "carbody": "sedan",
      "enginesize": 109,
      "horsepower": 100,
      "actual": 9995.0
    },
    {
      "index": 170,
      "name": "toyota tercel",
      "brand": "toyota",
      "carbody": "hardtop",
      "enginesize": 146,
      "horsepower": 116,
      "actual": 11199.0
    },
    {
      "index": 76,
      "name": "mitsubishi mirage",
      "brand": "mitsubishi",
      "carbody": "hatchback",
      "enginesize": 92,
      "horsepower": 68,
      "actual": 5389.0
    },
    {
      "index": 154,
      "name": "toyota corolla 1600 (sw)",
      "brand": "toyota",
      "carbody": "wagon",
      "enginesize": 92,
      "horsepower": 62,
      "actual": 7898.0
    },
    {
      "index": 104,
      "name": "nissan teana",
      "brand": "nissan",
      "carbody": "hatchback",
      "enginesize": 181,
      "horsepower": 160,
      "actual": 17199.0
    },
    {
      "index": 33,
      "name": "honda accord cvcc",
      "brand": "honda",
      "carbody": "hatchback",
      "enginesize": 92,
      "horsepower": 76,
      "actual": 6529.0
    },
    {
      "index": 12,
      "name": "bmw x1",
      "brand": "bmw",
      "carbody": "sedan",
      "enginesize": 164,
      "horsepower": 121,
      "actual": 20970.0
    },
    {
      "index": 129,
      "name": "porsche cayenne",
      "brand": "porsche",
      "carbody": "hatchback",
      "enginesize": 203,
      "horsepower": 288,
      "actual": 31400.5
    },
    {
      "index": 55,
      "name": "mazda 626",
      "brand": "mazda",
      "carbody": "hatchback",
      "enginesize": 70,
      "horsepower": 101,
      "actual": 10945.0
    },
    {
      "index": 66,
      "name": "mazda rx-7 gs",
      "brand": "mazda",
      "carbody": "sedan",
      "enginesize": 134,
      "horsepower": 72,
      "actual": 18344.0
    },
    {
      "index": 45,
      "name": "isuzu D-Max V-Cross",
      "brand": "isuzu",
      "carbody": "sedan",
      "enginesize": 90,
      "horsepower": 70,
      "actual": 8916.5
    },
    {
      "index": 169,
      "name": "toyota starlet",
      "brand": "toyota",
      "carbody": "hatchback",
      "enginesize": 146,
      "horsepower": 116,
      "actual": 9989.0
    },
    {
      "index": 130,
      "name": "renault 12tl",
      "brand": "renault",
      "carbody": "wagon",
      "enginesize": 132,
      "horsepower": 90,
      "actual": 9295.0
    },
    {
      "index": 7,
      "name": "audi 5000",
      "brand": "audi",
      "carbody": "wagon",
      "enginesize": 136,
      "horsepower": 110,
      "actual": 18920.0
    },
    {
      "index": 37,
      "name": "honda accord",
      "brand": "honda",
      "carbody": "hatchback",
      "enginesize": 110,
      "horsepower": 86,
      "actual": 7895.0
    },
    {
      "index": 152,
      "name": "toyota corolla 1200",
      "brand": "toyota",
      "carbody": "hatchback",
      "enginesize": 92,
      "horsepower": 62,
      "actual": 6488.0
    },
    {
      "index": 80,
      "name": "mitsubishi mirage g4",
      "brand": "mitsubishi",
      "carbody": "hatchback",
      "enginesize": 110,
      "horsepower": 116,
      "actual": 9959.0
    },
    {
      "index": 111,
      "name": "peugeot 504",
      "brand": "peugeot",
      "carbody": "sedan",
      "enginesize": 120,
      "horsepower": 95,
      "actual": 15580.0
    },
    {
      "index": 131,
      "name": "renault 5 gtl",
      "brand": "renault",
      "carbody": "hatchback",
      "enginesize": 132,
      "horsepower": 90,
      "actual": 9895.0
    },
    {
      "index": 171,
      "name": "toyota corolla",
      "brand": "toyota",
      "carbody": "hatchback",
      "enginesize": 146,
      "horsepower": 116,
      "actual": 11549.0
    },
    {
      "index": 179,
      "name": "toyota corona",
      "brand": "toyota",
      "carbody": "hatchback",
      "enginesize": 171,
      "horsepower": 161,
      "actual": 15998.0
    },
    {
      "index": 138,
      "name": "subaru",
      "brand": "subaru",
      "carbody": "hatchback",
      "enginesize": 97,
      "horsepower": 69,
      "actual": 5118.0
    },
    {
      "index": 156,
      "name": "toyota mark ii",
      "brand": "toyota",
      "carbody": "sedan",
      "enginesize": 98,
      "horsepower": 70,
      "actual": 6938.0
    },
    {
      "index": 113,
      "name": "peugeot 504",
      "brand": "peugeot",
      "carbody": "wagon",
      "enginesize": 120,
      "horsepower": 95,
      "actual": 16695.0
    },
    {
      "index": 161,
      "name": "toyota corolla",
      "brand": "toyota",
      "carbody": "hatchback",
      "enginesize": 98,
      "horsepower": 70,
      "actual": 8358.0
    },
    {
      "index": 89,
      "name": "Nissan versa",
      "brand": "nissan",
      "carbody": "sedan",
      "enginesize": 97,
      "horsepower": 69,
      "actual": 5499.0
    },
    {
      "index": 183,
      "name": "volkswagen 1131 deluxe sedan",
      "brand": "volkswagen",
      "carbody": "sedan",
      "enginesize": 109,
      "horsepower": 85,
      "actual": 7975.0
    },
    {
      "index": 193,
      "name": "volkswagen dasher",
      "brand": "volkswagen",
      "carbody": "wagon",
      "enginesize": 109,
      "horsepower": 88,
      "actual": 12290.0
    },
    {
      "index": 125,
      "name": "porsche macan",
      "brand": "porsche",
      "carbody": "hatchback",
      "enginesize": 151,
      "horsepower": 143,
      "actual": 22018.0
    },
    {
      "index": 173,
      "name": "toyota corolla",
      "brand": "toyota",
      "carbody": "sedan",
      "enginesize": 122,
      "horsepower": 92,
      "actual": 8948.0
    },
    {
      "index": 92,
      "name": "nissan latio",
      "brand": "nissan",
      "carbody": "sedan",
      "enginesize": 97,
      "horsepower": 69,
      "actual": 6849.0
    },
    {
      "index": 16,
      "name": "bmw x5",
      "brand": "bmw",
      "carbody": "sedan",
      "enginesize": 209,
      "horsepower": 182,
      "actual": 41315.0
    },
    {
      "index": 189,
      "name": "vw dasher",
      "brand": "volkswagen",
      "carbody": "convertible",
      "enginesize": 109,
      "horsepower": 90,
      "actual": 11595.0
    },
    {
      "index": 136,
      "name": "saab 99gle",
      "brand": "saab",
      "carbody": "hatchback",
      "enginesize": 121,
      "horsepower": 160,
      "actual": 18150.0
    },
    {
      "index": 22,
      "name": "dodge challenger se",
      "brand": "dodge",
      "carbody": "hatchback",
      "enginesize": 90,
      "horsepower": 68,
      "actual": 6377.0
    },
    {
      "index": 74,
      "name": "buick regal sport coupe (turbo)",
      "brand": "buick",
      "carbody": "hardtop",
      "enginesize": 304,
      "horsepower": 184,
      "actual": 45400.0
    },
    {
      "index": 44,
      "name": "isuzu D-Max ",
      "brand": "isuzu",
      "carbody": "sedan",
      "enginesize": 90,
      "horsepower": 70,
      "actual": 8916.5
    }
  ],
  "models": [
    {
      "key": "linear",
      "name": "標準線性回歸",
      "en": "Linear Regression (OLS)",
      "module": "sklearn.linear_model.LinearRegression",
      "desc": "最小平方法，沒有正則化，是其他模型的比較基準；One-Hot 後欄位多、資料少時容易 overfit。",
      "grid": {
        "fit_intercept": [
          true
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "fit_intercept": true
          },
          "converged": true,
          "test": {
            "mse": 34701539.75624531,
            "rmse": 5890.801283038269,
            "mae": 4183.649560880945,
            "r2": 0.5517544282223921,
            "adj_r2": -0.12061392944401983,
            "mape": 36.28694580403963,
            "max_error": 15474.531776883407
          },
          "train": {
            "mse": 2.0272128862143325e-22,
            "rmse": 1.4238022637340947e-11,
            "mae": 1.0936673788819462e-11,
            "r2": 1.0,
            "adj_r2": 1.0,
            "mape": 1.0613952436757891e-13,
            "max_error": 4.001776687800884e-11
          },
          "cv_rmse": 3752.9657086961643,
          "predictions": [
            6145.23,
            8476.76,
            17586.66,
            967.24,
            10806.47,
            13612.11,
            6964.68,
            539.59,
            26064.59,
            8522.82,
            8254.57,
            38899.54,
            11845.0,
            4044.0,
            5129.7,
            11765.39,
            9756.45,
            18215.61,
            10344.1,
            -37.61,
            10445.99,
            18317.59,
            13208.73,
            13403.03,
            16960.1,
            11125.88,
            2924.51,
            16234.78,
            2039.62,
            8362.5,
            9519.25,
            8660.19,
            31204.0,
            -5884.21,
            7167.45,
            25840.47,
            11852.52,
            21489.54,
            6980.95,
            41472.69,
            8098.08
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": -0.0
            },
            {
              "name": "brand_audi",
              "value": 462.0904
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 3434.2995
            },
            {
              "name": "brand_chevrolet",
              "value": -100.562
            },
            {
              "name": "brand_dodge",
              "value": -15.9235
            },
            {
              "name": "brand_honda",
              "value": 181.1588
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": -0.0
            },
            {
              "name": "brand_mazda",
              "value": 213.9026
            },
            {
              "name": "brand_mercury",
              "value": -903.8892
            },
            {
              "name": "brand_mitsubishi",
              "value": -593.0443
            },
            {
              "name": "brand_nissan",
              "value": 262.5245
            },
            {
              "name": "brand_peugeot",
              "value": 422.5556
            },
            {
              "name": "brand_plymouth",
              "value": -531.2048
            },
            {
              "name": "brand_porsche",
              "value": -0.0
            },
            {
              "name": "brand_renault",
              "value": -0.0
            },
            {
              "name": "brand_saab",
              "value": -1074.0438
            },
            {
              "name": "brand_subaru",
              "value": -537.021
            },
            {
              "name": "brand_toyota",
              "value": -565.8718
            },
            {
              "name": "brand_volkswagen",
              "value": -266.077
            },
            {
              "name": "brand_volvo",
              "value": 348.9398
            },
            {
              "name": "fueltype_diesel",
              "value": -456.6226
            },
            {
              "name": "fueltype_gas",
              "value": 456.6226
            },
            {
              "name": "aspiration_std",
              "value": -865.2656
            },
            {
              "name": "aspiration_turbo",
              "value": 865.2656
            },
            {
              "name": "doornumber_four",
              "value": -395.1541
            },
            {
              "name": "doornumber_two",
              "value": 395.1541
            },
            {
              "name": "carbody_convertible",
              "value": -0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": -256.9554
            },
            {
              "name": "carbody_sedan",
              "value": 295.7391
            },
            {
              "name": "carbody_wagon",
              "value": -86.0089
            },
            {
              "name": "drivewheel_4wd",
              "value": -350.0256
            },
            {
              "name": "drivewheel_fwd",
              "value": 98.597
            },
            {
              "name": "drivewheel_rwd",
              "value": 133.8988
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": -70.3734
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": 422.5556
            },
            {
              "name": "enginetype_ohc",
              "value": 961.268
            },
            {
              "name": "enginetype_ohcf",
              "value": -537.021
            },
            {
              "name": "enginetype_ohcv",
              "value": -1131.3079
            },
            {
              "name": "enginetype_rotor",
              "value": -442.431
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 181.1588
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 598.2179
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -442.431
            },
            {
              "name": "fuelsystem_idi",
              "value": -456.6226
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 46.6043
            },
            {
              "name": "fuelsystem_spdi",
              "value": -864.8351
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 1781.0474
            },
            {
              "name": "wheelbase",
              "value": -4284.7149
            },
            {
              "name": "carlength",
              "value": 1408.2553
            },
            {
              "name": "carwidth",
              "value": 1328.1384
            },
            {
              "name": "carheight",
              "value": -246.1948
            },
            {
              "name": "curbweight",
              "value": 4888.3067
            },
            {
              "name": "cylindernumber",
              "value": 781.2509
            },
            {
              "name": "enginesize",
              "value": 463.4284
            },
            {
              "name": "boreratio",
              "value": 2241.1719
            },
            {
              "name": "stroke",
              "value": -1976.5948
            },
            {
              "name": "compressionratio",
              "value": 2429.2785
            },
            {
              "name": "horsepower",
              "value": 112.2362
            },
            {
              "name": "peakrpm",
              "value": 2391.3764
            },
            {
              "name": "citympg",
              "value": -1.7224
            },
            {
              "name": "highwaympg",
              "value": 435.5629
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4363.390666049057,
              "r2": 0.7540677636899356,
              "train_rmse": 3216.914667502933,
              "train_r2": 0.6695124367408547
            },
            {
              "k": 2,
              "added": "peakrpm",
              "rmse": 4114.106005457747,
              "r2": 0.7813657395822555,
              "train_rmse": 3012.1148668120054,
              "train_r2": 0.7102528996130415
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3907.4966499994152,
              "r2": 0.8027738527051977,
              "train_rmse": 2517.91598929699,
              "train_r2": 0.7975310126996792
            },
            {
              "k": 4,
              "added": "stroke",
              "rmse": 3358.7625232886803,
              "r2": 0.8542777528300849,
              "train_rmse": 2300.5062000466132,
              "train_r2": 0.8309859318304568
            },
            {
              "k": 5,
              "added": "aspiration",
              "rmse": 3196.818991761399,
              "r2": 0.8679910564023767,
              "train_rmse": 2129.685486087884,
              "train_r2": 0.8551538415351339
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 3079.4085755475076,
              "r2": 0.8775096453395612,
              "train_rmse": 2076.0746340709456,
              "train_r2": 0.8623545171582141
            },
            {
              "k": 7,
              "added": "citympg",
              "rmse": 3003.85421831512,
              "r2": 0.8834465948528264,
              "train_rmse": 2069.2752762695,
              "train_r2": 0.8632546469381954
            },
            {
              "k": 8,
              "added": "carbody",
              "rmse": 2958.7832414506715,
              "r2": 0.8869179786943253,
              "train_rmse": 1998.1475969876037,
              "train_r2": 0.8724938392038554
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 2956.0411156875675,
              "r2": 0.8871274847034738,
              "train_rmse": 1995.6040780991273,
              "train_r2": 0.8728182475836797
            },
            {
              "k": 10,
              "added": "enginelocation",
              "rmse": 2956.041115687566,
              "r2": 0.8871274847034739,
              "train_rmse": 1995.6040780991275,
              "train_r2": 0.8728182475836797
            },
            {
              "k": 11,
              "added": "doornumber",
              "rmse": 2988.907278114194,
              "r2": 0.8846036300038271,
              "train_rmse": 1993.1370733079673,
              "train_r2": 0.8731325023590802
            },
            {
              "k": 12,
              "added": "fueltype",
              "rmse": 3004.103407462357,
              "r2": 0.8834272563322374,
              "train_rmse": 1988.5268864954896,
              "train_r2": 0.8737187203833514
            },
            {
              "k": 13,
              "added": "carheight",
              "rmse": 3050.7703094888466,
              "r2": 0.8797773533269738,
              "train_rmse": 1900.8424625479734,
              "train_r2": 0.8846099691970616
            },
            {
              "k": 14,
              "added": "curbweight",
              "rmse": 3181.088946147033,
              "r2": 0.869286968340001,
              "train_rmse": 1795.1300034207184,
              "train_r2": 0.8970875658339821
            },
            {
              "k": 15,
              "added": "fuelsystem",
              "rmse": 3318.4592181532526,
              "r2": 0.8577539445740813,
              "train_rmse": 1694.0796559165938,
              "train_r2": 0.9083476313300035
            },
            {
              "k": 16,
              "added": "drivewheel",
              "rmse": 3609.7979329118903,
              "r2": 0.8316810372420735,
              "train_rmse": 1605.6935980340222,
              "train_r2": 0.9176617957818851
            },
            {
              "k": 17,
              "added": "carlength",
              "rmse": 4251.001532669463,
              "r2": 0.7665737003684243,
              "train_rmse": 1545.6836491543509,
              "train_r2": 0.9237012777804495
            },
            {
              "k": 18,
              "added": "carwidth",
              "rmse": 4781.452534297338,
              "r2": 0.7046840117159423,
              "train_rmse": 1225.6643922323285,
              "train_r2": 0.952024536667921
            },
            {
              "k": 19,
              "added": "boreratio",
              "rmse": 4538.358724579922,
              "r2": 0.73394899494165,
              "train_rmse": 1224.0821169423866,
              "train_r2": 0.9521483248635422
            },
            {
              "k": 20,
              "added": "wheelbase",
              "rmse": 4543.722255697853,
              "r2": 0.7333197736107591,
              "train_rmse": 1224.0651405837439,
              "train_r2": 0.9521496521299967
            },
            {
              "k": 21,
              "added": "highwaympg",
              "rmse": 4660.781380739835,
              "r2": 0.719401899315578,
              "train_rmse": 1222.1134417851783,
              "train_r2": 0.9523021195296312
            },
            {
              "k": 22,
              "added": "brand",
              "rmse": 6042.681004507518,
              "r2": 0.5283426583120996,
              "train_rmse": 8.099100108990819e-12,
              "train_r2": 1.0
            },
            {
              "k": 23,
              "added": "cylindernumber",
              "rmse": 5884.711130385146,
              "r2": 0.5526807785417994,
              "train_rmse": 1.2386336186026634e-11,
              "train_r2": 1.0
            },
            {
              "k": 24,
              "added": "horsepower",
              "rmse": 5890.801283038278,
              "r2": 0.5517544282223905,
              "train_rmse": 1.4542675239256887e-11,
              "train_r2": 1.0
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "fit_intercept": true
          },
          "converged": true,
          "test": {
            "mse": 14242383.922415745,
            "rmse": 3773.9083086921632,
            "mae": 2623.718696036161,
            "r2": 0.8160287534898073,
            "adj_r2": 0.5400718837245182,
            "mape": 21.035120039099336,
            "max_error": 13791.159150574462
          },
          "train": {
            "mse": 695205.6777228016,
            "rmse": 833.7899482020646,
            "mae": 617.1881842773471,
            "r2": 0.9879380097151238,
            "adj_r2": 0.9826745957726324,
            "mape": 5.802236129265923,
            "max_error": 2367.3748980898563
          },
          "cv_rmse": 9137.725135956312,
          "predictions": [
            6821.68,
            17434.87,
            16970.75,
            -1834.41,
            8051.16,
            10782.57,
            5534.99,
            6294.59,
            14991.33,
            9912.73,
            23170.06,
            26244.67,
            11845.0,
            15533.83,
            6715.98,
            11006.5,
            12451.11,
            20815.08,
            10979.83,
            8209.3,
            11065.92,
            9137.4,
            12908.96,
            11561.08,
            17131.29,
            5650.56,
            7868.03,
            10593.79,
            7903.7,
            6737.47,
            7464.45,
            10163.1,
            18512.52,
            10751.67,
            7862.25,
            27523.84,
            13875.38,
            15661.52,
            5221.26,
            35137.15,
            5508.1
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 17.4001
            },
            {
              "name": "brand_audi",
              "value": 526.2622
            },
            {
              "name": "brand_bmw",
              "value": 1062.9572
            },
            {
              "name": "brand_buick",
              "value": 1187.6044
            },
            {
              "name": "brand_chevrolet",
              "value": -241.0261
            },
            {
              "name": "brand_dodge",
              "value": -859.3385
            },
            {
              "name": "brand_honda",
              "value": 291.7697
            },
            {
              "name": "brand_isuzu",
              "value": -450.4197
            },
            {
              "name": "brand_jaguar",
              "value": 637.742
            },
            {
              "name": "brand_mazda",
              "value": -294.0015
            },
            {
              "name": "brand_mercury",
              "value": 212.3155
            },
            {
              "name": "brand_mitsubishi",
              "value": -721.6865
            },
            {
              "name": "brand_nissan",
              "value": -195.6609
            },
            {
              "name": "brand_peugeot",
              "value": -541.7365
            },
            {
              "name": "brand_plymouth",
              "value": -873.5485
            },
            {
              "name": "brand_porsche",
              "value": 718.7238
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 915.9827
            },
            {
              "name": "brand_subaru",
              "value": 211.8935
            },
            {
              "name": "brand_toyota",
              "value": -304.2969
            },
            {
              "name": "brand_volkswagen",
              "value": -494.6815
            },
            {
              "name": "brand_volvo",
              "value": 553.1411
            },
            {
              "name": "fueltype_diesel",
              "value": 235.0937
            },
            {
              "name": "fueltype_gas",
              "value": -235.0937
            },
            {
              "name": "aspiration_std",
              "value": -651.1086
            },
            {
              "name": "aspiration_turbo",
              "value": 651.1086
            },
            {
              "name": "doornumber_four",
              "value": 231.9112
            },
            {
              "name": "doornumber_two",
              "value": -231.9112
            },
            {
              "name": "carbody_convertible",
              "value": 721.4343
            },
            {
              "name": "carbody_hardtop",
              "value": -128.6731
            },
            {
              "name": "carbody_hatchback",
              "value": -7.8589
            },
            {
              "name": "carbody_sedan",
              "value": -44.0806
            },
            {
              "name": "carbody_wagon",
              "value": -96.3937
            },
            {
              "name": "drivewheel_4wd",
              "value": -102.7448
            },
            {
              "name": "drivewheel_fwd",
              "value": -310.6545
            },
            {
              "name": "drivewheel_rwd",
              "value": 371.1925
            },
            {
              "name": "enginelocation_front",
              "value": -718.7238
            },
            {
              "name": "enginelocation_rear",
              "value": 718.7238
            },
            {
              "name": "enginetype_dohc",
              "value": -59.2951
            },
            {
              "name": "enginetype_dohcv",
              "value": -0.0
            },
            {
              "name": "enginetype_l",
              "value": -541.7365
            },
            {
              "name": "enginetype_ohc",
              "value": 159.7905
            },
            {
              "name": "enginetype_ohcf",
              "value": 465.7531
            },
            {
              "name": "enginetype_ohcv",
              "value": -340.2997
            },
            {
              "name": "enginetype_rotor",
              "value": 326.9075
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -413.2616
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -23.6751
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 326.9075
            },
            {
              "name": "fuelsystem_idi",
              "value": 235.0937
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -129.1382
            },
            {
              "name": "fuelsystem_spdi",
              "value": 12.158
            },
            {
              "name": "fuelsystem_spfi",
              "value": 244.7117
            },
            {
              "name": "symboling",
              "value": -147.5838
            },
            {
              "name": "wheelbase",
              "value": 2334.3051
            },
            {
              "name": "carlength",
              "value": -1332.5516
            },
            {
              "name": "carwidth",
              "value": 689.0237
            },
            {
              "name": "carheight",
              "value": -631.065
            },
            {
              "name": "curbweight",
              "value": 1803.8566
            },
            {
              "name": "cylindernumber",
              "value": 1334.0004
            },
            {
              "name": "enginesize",
              "value": 3212.916
            },
            {
              "name": "boreratio",
              "value": -1141.6466
            },
            {
              "name": "stroke",
              "value": 817.0467
            },
            {
              "name": "compressionratio",
              "value": -1106.4002
            },
            {
              "name": "horsepower",
              "value": -1377.958
            },
            {
              "name": "peakrpm",
              "value": 556.3516
            },
            {
              "name": "citympg",
              "value": -1711.6885
            },
            {
              "name": "highwaympg",
              "value": 1828.5646
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4237.184730936213,
              "r2": 0.7680886203333048,
              "train_rmse": 3297.2400048430536,
              "train_r2": 0.8113717286005745
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3526.6850390738177,
              "r2": 0.8393426447530538,
              "train_rmse": 1674.7043573830451,
              "train_r2": 0.95133889523236
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3331.988922563192,
              "r2": 0.8565916760354441,
              "train_rmse": 1446.4062309299838,
              "train_r2": 0.9637017044836651
            },
            {
              "k": 4,
              "added": "boreratio",
              "rmse": 3289.3389353817774,
              "r2": 0.8602394780601117,
              "train_rmse": 1443.9253110304278,
              "train_r2": 0.9638261175714707
            },
            {
              "k": 5,
              "added": "peakrpm",
              "rmse": 3238.072456394693,
              "r2": 0.8645620451071967,
              "train_rmse": 1440.4456276883727,
              "train_r2": 0.9640002567531695
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 3208.1266036090315,
              "r2": 0.8670555352753071,
              "train_rmse": 1414.2031276313585,
              "train_r2": 0.9653000178973938
            },
            {
              "k": 7,
              "added": "cylindernumber",
              "rmse": 3149.2536598016254,
              "r2": 0.8718901425805989,
              "train_rmse": 1390.232445561936,
              "train_r2": 0.9664663749590222
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 3147.5552909417493,
              "r2": 0.8720282826905721,
              "train_rmse": 1390.21510507042,
              "train_r2": 0.9664672114895116
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3102.1195319512312,
              "r2": 0.8756962247837289,
              "train_rmse": 1252.8703474938195,
              "train_r2": 0.9727655928838684
            },
            {
              "k": 10,
              "added": "doornumber",
              "rmse": 3096.7426348951103,
              "r2": 0.8761267622631664,
              "train_rmse": 1242.4067689482526,
              "train_r2": 0.9732185996477468
            },
            {
              "k": 11,
              "added": "horsepower",
              "rmse": 3086.799533658111,
              "r2": 0.8769209559865229,
              "train_rmse": 1204.8107356278701,
              "train_r2": 0.9748149207703134
            },
            {
              "k": 12,
              "added": "carheight",
              "rmse": 3085.606206116193,
              "r2": 0.8770160999837131,
              "train_rmse": 1203.3761029775987,
              "train_r2": 0.9748748635051115
            },
            {
              "k": 13,
              "added": "drivewheel",
              "rmse": 3082.24949919061,
              "r2": 0.8772835329195607,
              "train_rmse": 1200.0245042826184,
              "train_r2": 0.9750146238112347
            },
            {
              "k": 14,
              "added": "enginelocation",
              "rmse": 3086.8512015852193,
              "r2": 0.8769168356721151,
              "train_rmse": 1200.0245042826182,
              "train_r2": 0.9750146238112347
            },
            {
              "k": 15,
              "added": "carbody",
              "rmse": 3138.791257371171,
              "r2": 0.8727399378685072,
              "train_rmse": 1187.6832497127148,
              "train_r2": 0.9755258889073787
            },
            {
              "k": 16,
              "added": "highwaympg",
              "rmse": 3226.921607106799,
              "r2": 0.8654932459038336,
              "train_rmse": 1185.4277663576713,
              "train_r2": 0.9756187563199935
            },
            {
              "k": 17,
              "added": "citympg",
              "rmse": 3288.300316075689,
              "r2": 0.8603277237910132,
              "train_rmse": 1174.75584645564,
              "train_r2": 0.9760557689732031
            },
            {
              "k": 18,
              "added": "curbweight",
              "rmse": 3334.0580765012455,
              "r2": 0.8564135085561656,
              "train_rmse": 1047.3947172768046,
              "train_r2": 0.9809661596495115
            },
            {
              "k": 19,
              "added": "stroke",
              "rmse": 3327.653149773263,
              "r2": 0.8569646552810581,
              "train_rmse": 1047.3788015898665,
              "train_r2": 0.9809667381025772
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3374.702557236508,
              "r2": 0.8528913318664167,
              "train_rmse": 993.988572253554,
              "train_r2": 0.9828577254358988
            },
            {
              "k": 21,
              "added": "wheelbase",
              "rmse": 3462.7018703503372,
              "r2": 0.8451192420016078,
              "train_rmse": 948.4165628817148,
              "train_r2": 0.9843935572500179
            },
            {
              "k": 22,
              "added": "carlength",
              "rmse": 3466.9094781311633,
              "r2": 0.8447426150548287,
              "train_rmse": 939.110237554043,
              "train_r2": 0.9846983306227822
            },
            {
              "k": 23,
              "added": "carwidth",
              "rmse": 3471.35779469635,
              "r2": 0.8443439446710472,
              "train_rmse": 913.9613119183191,
              "train_r2": 0.9855068999993541
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 3773.908308692115,
              "r2": 0.8160287534898121,
              "train_rmse": 833.7899482020647,
              "train_r2": 0.9879380097151238
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "fit_intercept": true
          },
          "converged": true,
          "test": {
            "mse": 9521288.906445116,
            "rmse": 3085.6585855283984,
            "mae": 2109.4729406829833,
            "r2": 0.8770119245454753,
            "adj_r2": 0.6925298113636882,
            "mape": 17.579845136873203,
            "max_error": 11337.444835747876
          },
          "train": {
            "mse": 1137154.3741217733,
            "rmse": 1066.3744061640703,
            "mae": 861.0938180806385,
            "r2": 0.9810628609170851,
            "adj_r2": 0.9762787415698223,
            "mape": 7.916156154010719,
            "max_error": 3301.2524436617095
          },
          "cv_rmse": 2422.7037578225704,
          "predictions": [
            6345.11,
            18191.95,
            15745.04,
            -1587.74,
            9392.33,
            13524.19,
            6591.05,
            5060.0,
            15819.31,
            7857.41,
            21439.59,
            29762.98,
            12732.65,
            15243.73,
            7418.95,
            12084.8,
            10013.73,
            19023.44,
            8595.13,
            7721.86,
            9936.49,
            11131.29,
            10570.36,
            12890.13,
            18649.94,
            6393.76,
            7612.74,
            12416.0,
            7275.15,
            5904.78,
            7996.49,
            10289.26,
            18892.57,
            10288.56,
            7367.37,
            29977.56,
            13733.45,
            15461.59,
            4615.92,
            36630.91,
            6133.13
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 270.9914
            },
            {
              "name": "brand_audi",
              "value": 428.6138
            },
            {
              "name": "brand_bmw",
              "value": 1253.4925
            },
            {
              "name": "brand_buick",
              "value": 795.3839
            },
            {
              "name": "brand_chevrolet",
              "value": -399.8352
            },
            {
              "name": "brand_dodge",
              "value": -647.6829
            },
            {
              "name": "brand_honda",
              "value": 90.9827
            },
            {
              "name": "brand_isuzu",
              "value": -385.5068
            },
            {
              "name": "brand_jaguar",
              "value": 249.713
            },
            {
              "name": "brand_mazda",
              "value": -30.3683
            },
            {
              "name": "brand_mercury",
              "value": -141.319
            },
            {
              "name": "brand_mitsubishi",
              "value": -618.4667
            },
            {
              "name": "brand_nissan",
              "value": -169.1239
            },
            {
              "name": "brand_peugeot",
              "value": -469.6585
            },
            {
              "name": "brand_plymouth",
              "value": -813.9228
            },
            {
              "name": "brand_porsche",
              "value": 579.1866
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 767.9386
            },
            {
              "name": "brand_subaru",
              "value": 34.4898
            },
            {
              "name": "brand_toyota",
              "value": -266.91
            },
            {
              "name": "brand_volkswagen",
              "value": -171.8237
            },
            {
              "name": "brand_volvo",
              "value": 46.4361
            },
            {
              "name": "fueltype_diesel",
              "value": 829.7359
            },
            {
              "name": "fueltype_gas",
              "value": -829.7359
            },
            {
              "name": "aspiration_std",
              "value": -442.1963
            },
            {
              "name": "aspiration_turbo",
              "value": 442.1963
            },
            {
              "name": "doornumber_four",
              "value": 296.701
            },
            {
              "name": "doornumber_two",
              "value": -296.701
            },
            {
              "name": "carbody_convertible",
              "value": 770.1928
            },
            {
              "name": "carbody_hardtop",
              "value": 95.3492
            },
            {
              "name": "carbody_hatchback",
              "value": -90.6342
            },
            {
              "name": "carbody_sedan",
              "value": -32.3405
            },
            {
              "name": "carbody_wagon",
              "value": -257.2112
            },
            {
              "name": "drivewheel_4wd",
              "value": -178.9647
            },
            {
              "name": "drivewheel_fwd",
              "value": -344.9424
            },
            {
              "name": "drivewheel_rwd",
              "value": 427.9856
            },
            {
              "name": "enginelocation_front",
              "value": -579.1866
            },
            {
              "name": "enginelocation_rear",
              "value": 579.1866
            },
            {
              "name": "enginetype_dohc",
              "value": -112.0767
            },
            {
              "name": "enginetype_dohcv",
              "value": -0.0
            },
            {
              "name": "enginetype_l",
              "value": -469.6585
            },
            {
              "name": "enginetype_ohc",
              "value": 301.404
            },
            {
              "name": "enginetype_ohcf",
              "value": 312.1986
            },
            {
              "name": "enginetype_ohcv",
              "value": -516.7089
            },
            {
              "name": "enginetype_rotor",
              "value": 369.9966
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -581.1281
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -19.6395
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 369.9966
            },
            {
              "name": "fuelsystem_idi",
              "value": 829.7359
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -308.0488
            },
            {
              "name": "fuelsystem_spdi",
              "value": -279.0773
            },
            {
              "name": "fuelsystem_spfi",
              "value": 156.0852
            },
            {
              "name": "symboling",
              "value": 125.7652
            },
            {
              "name": "wheelbase",
              "value": 2298.8599
            },
            {
              "name": "carlength",
              "value": -1315.8825
            },
            {
              "name": "carwidth",
              "value": 290.5174
            },
            {
              "name": "carheight",
              "value": -488.7253
            },
            {
              "name": "curbweight",
              "value": 2524.843
            },
            {
              "name": "cylindernumber",
              "value": 432.0909
            },
            {
              "name": "enginesize",
              "value": 3348.6593
            },
            {
              "name": "boreratio",
              "value": -782.686
            },
            {
              "name": "stroke",
              "value": 135.1424
            },
            {
              "name": "compressionratio",
              "value": -3155.0166
            },
            {
              "name": "horsepower",
              "value": 520.8508
            },
            {
              "name": "peakrpm",
              "value": 963.6752
            },
            {
              "name": "citympg",
              "value": 761.0303
            },
            {
              "name": "highwaympg",
              "value": 531.076
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4105.210035979614,
              "r2": 0.7823102271080818,
              "train_rmse": 3627.346544582245,
              "train_r2": 0.7808845304534857
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3425.5824185457654,
              "r2": 0.8484220237721481,
              "train_rmse": 2019.5163136846888,
              "train_r2": 0.9320812516080229
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3195.4753231800128,
              "r2": 0.8681020035617524,
              "train_rmse": 1933.9574659563389,
              "train_r2": 0.937714238393865
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 2992.4152164600123,
              "r2": 0.884332600585507,
              "train_rmse": 1933.9574659563386,
              "train_r2": 0.937714238393865
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 2893.7317682295056,
              "r2": 0.8918357342200504,
              "train_rmse": 1747.3423632200024,
              "train_r2": 0.9491546834975222
            },
            {
              "k": 6,
              "added": "fueltype",
              "rmse": 2860.1771606517714,
              "r2": 0.8943296536006612,
              "train_rmse": 1702.484820712473,
              "train_r2": 0.9517317626635419
            },
            {
              "k": 7,
              "added": "compressionratio",
              "rmse": 2816.467853689086,
              "r2": 0.8975346896569673,
              "train_rmse": 1680.1598479772829,
              "train_r2": 0.9529893618834955
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 2800.8035367011526,
              "r2": 0.8986712804458776,
              "train_rmse": 1678.035878487815,
              "train_r2": 0.9531081434972065
            },
            {
              "k": 9,
              "added": "carbody",
              "rmse": 2798.327504597379,
              "r2": 0.898850359241753,
              "train_rmse": 1628.540712524111,
              "train_r2": 0.9558335815436235
            },
            {
              "k": 10,
              "added": "cylindernumber",
              "rmse": 2790.672671168867,
              "r2": 0.8994029926432704,
              "train_rmse": 1524.5808487709742,
              "train_r2": 0.9612924340293701
            },
            {
              "k": 11,
              "added": "carwidth",
              "rmse": 2736.8917053561786,
              "r2": 0.9032429788889179,
              "train_rmse": 1411.3028864627659,
              "train_r2": 0.9668307690564953
            },
            {
              "k": 12,
              "added": "carheight",
              "rmse": 2733.8400190082575,
              "r2": 0.9034586304346606,
              "train_rmse": 1407.9951844636862,
              "train_r2": 0.9669860657869971
            },
            {
              "k": 13,
              "added": "carlength",
              "rmse": 2738.919670792447,
              "r2": 0.9030995369024777,
              "train_rmse": 1407.6188921937785,
              "train_r2": 0.9670037096374132
            },
            {
              "k": 14,
              "added": "curbweight",
              "rmse": 2759.060810188381,
              "r2": 0.901669146816887,
              "train_rmse": 1348.8000342595365,
              "train_r2": 0.969703666053069
            },
            {
              "k": 15,
              "added": "citympg",
              "rmse": 2723.834084120605,
              "r2": 0.9041640256892036,
              "train_rmse": 1346.951067926123,
              "train_r2": 0.969786670954372
            },
            {
              "k": 16,
              "added": "fuelsystem",
              "rmse": 2688.631589092805,
              "r2": 0.9066251631067322,
              "train_rmse": 1282.5182435339025,
              "train_r2": 0.9726081070495587
            },
            {
              "k": 17,
              "added": "symboling",
              "rmse": 2681.395674068797,
              "r2": 0.9071270862382922,
              "train_rmse": 1282.2388203355677,
              "train_r2": 0.9726200415332847
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 2682.744236872958,
              "r2": 0.9070336450105422,
              "train_rmse": 1282.1412898138274,
              "train_r2": 0.9726242065609441
            },
            {
              "k": 19,
              "added": "wheelbase",
              "rmse": 2697.3931080070397,
              "r2": 0.9060156051484421,
              "train_rmse": 1192.3581523699197,
              "train_r2": 0.9763239966141741
            },
            {
              "k": 20,
              "added": "drivewheel",
              "rmse": 2717.115474683837,
              "r2": 0.904636220660528,
              "train_rmse": 1180.977045097577,
              "train_r2": 0.976773816384449
            },
            {
              "k": 21,
              "added": "aspiration",
              "rmse": 2770.2853659842185,
              "r2": 0.9008674499133615,
              "train_rmse": 1143.608311248653,
              "train_r2": 0.9782204175920939
            },
            {
              "k": 22,
              "added": "doornumber",
              "rmse": 2898.2968430945425,
              "r2": 0.8914941908455191,
              "train_rmse": 1111.0939245893135,
              "train_r2": 0.9794412602736644
            },
            {
              "k": 23,
              "added": "stroke",
              "rmse": 2983.260876225894,
              "r2": 0.8850392131585801,
              "train_rmse": 1104.3355682678134,
              "train_r2": 0.9796906014252557
            },
            {
              "k": 24,
              "added": "enginetype",
              "rmse": 3085.658585528398,
              "r2": 0.8770119245454753,
              "train_rmse": 1066.3744061640703,
              "train_r2": 0.9810628609170851
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "fit_intercept": true
          },
          "converged": true,
          "test": {
            "mse": 9538762.884187022,
            "rmse": 3088.488770286695,
            "mae": 1859.1244667849032,
            "r2": 0.8767862102630783,
            "adj_r2": 0.6919655256576959,
            "mape": 15.399695365923764,
            "max_error": 12251.884406517936
          },
          "train": {
            "mse": 1512655.6041128554,
            "rmse": 1229.9006480658734,
            "mae": 986.3392866867409,
            "r2": 0.9748016781943257,
            "adj_r2": 0.9704508888178064,
            "mape": 8.430446720940822,
            "max_error": 3617.5236137776483
          },
          "cv_rmse": 2167.803233388517,
          "predictions": [
            6448.08,
            16705.08,
            15030.93,
            -1295.37,
            9487.06,
            11294.68,
            6678.59,
            4900.52,
            16382.14,
            8058.93,
            21256.41,
            29795.65,
            12731.05,
            14237.87,
            7920.25,
            10780.04,
            9982.1,
            19510.1,
            8369.06,
            7674.78,
            9972.67,
            13164.36,
            10690.42,
            11689.43,
            17888.73,
            7275.57,
            7532.5,
            14114.01,
            7202.05,
            5829.31,
            8482.94,
            10748.54,
            20100.34,
            9602.58,
            7254.02,
            29063.12,
            13546.13,
            14891.13,
            4787.53,
            35082.81,
            6876.51
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 329.8922
            },
            {
              "name": "brand_audi",
              "value": 224.8817
            },
            {
              "name": "brand_bmw",
              "value": 1247.4246
            },
            {
              "name": "brand_buick",
              "value": 888.3995
            },
            {
              "name": "brand_chevrolet",
              "value": -281.2914
            },
            {
              "name": "brand_dodge",
              "value": -693.8477
            },
            {
              "name": "brand_honda",
              "value": 171.7569
            },
            {
              "name": "brand_isuzu",
              "value": -213.0713
            },
            {
              "name": "brand_jaguar",
              "value": 367.6791
            },
            {
              "name": "brand_mazda",
              "value": -45.4513
            },
            {
              "name": "brand_mercury",
              "value": -33.9026
            },
            {
              "name": "brand_mitsubishi",
              "value": -748.481
            },
            {
              "name": "brand_nissan",
              "value": -142.6917
            },
            {
              "name": "brand_peugeot",
              "value": -443.5578
            },
            {
              "name": "brand_plymouth",
              "value": -620.6131
            },
            {
              "name": "brand_porsche",
              "value": 742.5683
            },
            {
              "name": "brand_renault",
              "value": -0.0
            },
            {
              "name": "brand_saab",
              "value": 605.9893
            },
            {
              "name": "brand_subaru",
              "value": -84.8255
            },
            {
              "name": "brand_toyota",
              "value": -328.5947
            },
            {
              "name": "brand_volkswagen",
              "value": -117.1071
            },
            {
              "name": "brand_volvo",
              "value": 158.8979
            },
            {
              "name": "fueltype_diesel",
              "value": 1002.6464
            },
            {
              "name": "fueltype_gas",
              "value": -1002.6464
            },
            {
              "name": "aspiration_std",
              "value": -446.5487
            },
            {
              "name": "aspiration_turbo",
              "value": 446.5487
            },
            {
              "name": "doornumber_four",
              "value": 280.8139
            },
            {
              "name": "doornumber_two",
              "value": -280.8139
            },
            {
              "name": "carbody_convertible",
              "value": 691.1245
            },
            {
              "name": "carbody_hardtop",
              "value": -82.7734
            },
            {
              "name": "carbody_hatchback",
              "value": -111.7444
            },
            {
              "name": "carbody_sedan",
              "value": 29.1251
            },
            {
              "name": "carbody_wagon",
              "value": -206.5854
            },
            {
              "name": "drivewheel_4wd",
              "value": -249.6231
            },
            {
              "name": "drivewheel_fwd",
              "value": -213.3234
            },
            {
              "name": "drivewheel_rwd",
              "value": 329.1442
            },
            {
              "name": "enginelocation_front",
              "value": -742.5683
            },
            {
              "name": "enginelocation_rear",
              "value": 742.5683
            },
            {
              "name": "enginetype_dohc",
              "value": -170.4295
            },
            {
              "name": "enginetype_dohcv",
              "value": -0.0
            },
            {
              "name": "enginetype_l",
              "value": -443.5578
            },
            {
              "name": "enginetype_ohc",
              "value": 93.4886
            },
            {
              "name": "enginetype_ohcf",
              "value": 280.1853
            },
            {
              "name": "enginetype_ohcv",
              "value": -488.1175
            },
            {
              "name": "enginetype_rotor",
              "value": 1056.978
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -632.6934
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 28.2663
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -268.8152
            },
            {
              "name": "fuelsystem_idi",
              "value": 1002.6464
            },
            {
              "name": "fuelsystem_mfi",
              "value": -80.1369
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -208.5634
            },
            {
              "name": "fuelsystem_spdi",
              "value": -257.9955
            },
            {
              "name": "fuelsystem_spfi",
              "value": 59.4888
            },
            {
              "name": "symboling",
              "value": 376.356
            },
            {
              "name": "wheelbase",
              "value": 2051.3131
            },
            {
              "name": "carlength",
              "value": -1601.0664
            },
            {
              "name": "carwidth",
              "value": 956.7044
            },
            {
              "name": "carheight",
              "value": -447.4795
            },
            {
              "name": "curbweight",
              "value": 2906.4331
            },
            {
              "name": "cylindernumber",
              "value": 848.6802
            },
            {
              "name": "enginesize",
              "value": 2612.6233
            },
            {
              "name": "boreratio",
              "value": -608.6932
            },
            {
              "name": "stroke",
              "value": -40.3722
            },
            {
              "name": "compressionratio",
              "value": -3647.1928
            },
            {
              "name": "horsepower",
              "value": -349.8511
            },
            {
              "name": "peakrpm",
              "value": 963.7498
            },
            {
              "name": "citympg",
              "value": 682.4934
            },
            {
              "name": "highwaympg",
              "value": 188.2531
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4103.113944084136,
              "r2": 0.7825324721447275,
              "train_rmse": 3813.510392325479,
              "train_r2": 0.757740160174077
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3315.4492216630742,
              "r2": 0.8580118750887498,
              "train_rmse": 2198.0168353563454,
              "train_r2": 0.9195189588032444
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3105.5727943849765,
              "r2": 0.8754193221858404,
              "train_rmse": 2110.4204221160876,
              "train_r2": 0.925805874746434
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 2921.448193960476,
              "r2": 0.88975379692365,
              "train_rmse": 2110.420422116087,
              "train_r2": 0.925805874746434
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 2846.4174380708237,
              "r2": 0.8953439244907359,
              "train_rmse": 1908.4920405163564,
              "train_r2": 0.9393246537515912
            },
            {
              "k": 6,
              "added": "fueltype",
              "rmse": 2785.1056125503146,
              "r2": 0.8998039503382892,
              "train_rmse": 1874.207735684568,
              "train_r2": 0.9414850269406639
            },
            {
              "k": 7,
              "added": "compressionratio",
              "rmse": 2765.00683605625,
              "r2": 0.9012448663434223,
              "train_rmse": 1870.9821960713666,
              "train_r2": 0.9416862639175038
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 2743.498786956008,
              "r2": 0.9027752562006752,
              "train_rmse": 1866.9035417516875,
              "train_r2": 0.9419402292735363
            },
            {
              "k": 9,
              "added": "cylindernumber",
              "rmse": 2690.908189639862,
              "r2": 0.9064669657504574,
              "train_rmse": 1818.1779090790492,
              "train_r2": 0.9449313651065596
            },
            {
              "k": 10,
              "added": "stroke",
              "rmse": 2681.3506810289236,
              "r2": 0.9071302029731286,
              "train_rmse": 1818.11780202056,
              "train_r2": 0.944935006069228
            },
            {
              "k": 11,
              "added": "wheelbase",
              "rmse": 2635.8002396910415,
              "r2": 0.9102587222765528,
              "train_rmse": 1771.2291227408793,
              "train_r2": 0.9477385992437931
            },
            {
              "k": 12,
              "added": "carlength",
              "rmse": 2640.4843982151733,
              "r2": 0.9099394751015377,
              "train_rmse": 1771.0517891934232,
              "train_r2": 0.9477490634299744
            },
            {
              "k": 13,
              "added": "doornumber",
              "rmse": 2641.064808951604,
              "r2": 0.9098998779422909,
              "train_rmse": 1769.0101998303749,
              "train_r2": 0.947869459086273
            },
            {
              "k": 14,
              "added": "carheight",
              "rmse": 2694.7379359965203,
              "r2": 0.9062005406808524,
              "train_rmse": 1713.4022053105346,
              "train_r2": 0.9510953449038789
            },
            {
              "k": 15,
              "added": "carwidth",
              "rmse": 2725.3556801937825,
              "r2": 0.9040569234444353,
              "train_rmse": 1642.0965735869668,
              "train_r2": 0.9550811171082654
            },
            {
              "k": 16,
              "added": "fuelsystem",
              "rmse": 2706.850306180744,
              "r2": 0.9053554216662868,
              "train_rmse": 1611.8903385614678,
              "train_r2": 0.9567184762778118
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 2767.0516195232444,
              "r2": 0.9010987491412161,
              "train_rmse": 1579.952897003373,
              "train_r2": 0.9584166152662045
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 2828.516713899777,
              "r2": 0.8966561204306652,
              "train_rmse": 1572.9630530343193,
              "train_r2": 0.9587837381296993
            },
            {
              "k": 19,
              "added": "curbweight",
              "rmse": 2792.8672245604616,
              "r2": 0.8992447137381828,
              "train_rmse": 1463.300791420097,
              "train_r2": 0.9643303562182104
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 2784.448180714955,
              "r2": 0.8998512478611451,
              "train_rmse": 1461.7630610549645,
              "train_r2": 0.9644052847285669
            },
            {
              "k": 21,
              "added": "enginetype",
              "rmse": 2846.8004607142616,
              "r2": 0.8953157569119536,
              "train_rmse": 1374.1273287735457,
              "train_r2": 0.9685453026215561
            },
            {
              "k": 22,
              "added": "carbody",
              "rmse": 2917.316241500019,
              "r2": 0.8900654299896991,
              "train_rmse": 1259.0162203132736,
              "train_r2": 0.9735945114057583
            },
            {
              "k": 23,
              "added": "symboling",
              "rmse": 2996.3221619805,
              "r2": 0.8840303689743672,
              "train_rmse": 1245.7013194053413,
              "train_r2": 0.974150067931041
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3088.488770286692,
              "r2": 0.8767862102630786,
              "train_rmse": 1229.9006480658734,
              "train_r2": 0.9748016781943257
            }
          ]
        }
      }
    },
    {
      "key": "ridge",
      "name": "Ridge 回歸",
      "en": "Ridge Regression (L2)",
      "module": "sklearn.linear_model.Ridge",
      "desc": "加上 L2 懲罰 α·Σβ²，讓係數變小但不會歸零，可降低引擎大小、馬力、車重等特徵的共線性影響。",
      "grid": {
        "alpha": [
          0.001,
          0.0032,
          0.01,
          0.0316,
          0.1,
          0.3162,
          1.0,
          3.1623,
          10.0,
          31.6228,
          100.0,
          316.2278,
          1000.0,
          3162.2777,
          10000.0
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "alpha": 31.6228
          },
          "converged": true,
          "test": {
            "mse": 24997307.973951247,
            "rmse": 4999.73079014773,
            "mae": 2861.6109215848787,
            "r2": 0.6771056072902886,
            "adj_r2": 0.19276401822572142,
            "mape": 19.64975849903968,
            "max_error": 21925.501824374976
          },
          "train": {
            "mse": 1611538.4195321663,
            "rmse": 1269.4638315179234,
            "mae": 865.1607845424344,
            "r2": 0.9485344399787647,
            "adj_r2": 0.8661895439447883,
            "mape": 7.263393874016708,
            "max_error": 4359.047751114133
          },
          "cv_rmse": 2399.9489485826766,
          "predictions": [
            7108.92,
            16000.16,
            16045.83,
            1333.01,
            10178.97,
            12938.59,
            6799.59,
            7912.46,
            16778.36,
            8841.8,
            15068.06,
            21558.9,
            11329.16,
            12109.66,
            6804.24,
            12909.22,
            11752.83,
            18523.56,
            10774.18,
            6936.35,
            12442.25,
            13856.53,
            12025.09,
            13062.19,
            16819.69,
            6302.09,
            7703.91,
            14456.19,
            7886.82,
            7389.78,
            9864.73,
            10874.9,
            14535.59,
            11200.21,
            7342.49,
            19389.5,
            9122.81,
            16053.9,
            7085.48,
            30894.71,
            6889.69
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 517.6071
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 882.9152
            },
            {
              "name": "brand_chevrolet",
              "value": -51.1247
            },
            {
              "name": "brand_dodge",
              "value": -49.7257
            },
            {
              "name": "brand_honda",
              "value": 57.9503
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 0.0
            },
            {
              "name": "brand_mazda",
              "value": -122.8527
            },
            {
              "name": "brand_mercury",
              "value": -47.53
            },
            {
              "name": "brand_mitsubishi",
              "value": -109.956
            },
            {
              "name": "brand_nissan",
              "value": -148.1117
            },
            {
              "name": "brand_peugeot",
              "value": -202.266
            },
            {
              "name": "brand_plymouth",
              "value": -36.3453
            },
            {
              "name": "brand_porsche",
              "value": 0.0
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 257.3238
            },
            {
              "name": "brand_subaru",
              "value": -155.0234
            },
            {
              "name": "brand_toyota",
              "value": -109.5256
            },
            {
              "name": "brand_volkswagen",
              "value": -229.4709
            },
            {
              "name": "brand_volvo",
              "value": 107.9363
            },
            {
              "name": "fueltype_diesel",
              "value": 24.7662
            },
            {
              "name": "fueltype_gas",
              "value": -24.7662
            },
            {
              "name": "aspiration_std",
              "value": -252.24
            },
            {
              "name": "aspiration_turbo",
              "value": 252.24
            },
            {
              "name": "doornumber_four",
              "value": -21.8444
            },
            {
              "name": "doornumber_two",
              "value": 21.8444
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 41.5894
            },
            {
              "name": "carbody_sedan",
              "value": 52.1922
            },
            {
              "name": "carbody_wagon",
              "value": -135.6424
            },
            {
              "name": "drivewheel_4wd",
              "value": -11.8075
            },
            {
              "name": "drivewheel_fwd",
              "value": -205.6781
            },
            {
              "name": "drivewheel_rwd",
              "value": 234.7378
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": -38.865
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -202.266
            },
            {
              "name": "enginetype_ohc",
              "value": 69.1087
            },
            {
              "name": "enginetype_ohcf",
              "value": -155.0234
            },
            {
              "name": "enginetype_ohcv",
              "value": 248.3841
            },
            {
              "name": "enginetype_rotor",
              "value": 104.4827
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 57.9503
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -332.3247
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 104.4827
            },
            {
              "name": "fuelsystem_idi",
              "value": 24.7662
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 228.7712
            },
            {
              "name": "fuelsystem_spdi",
              "value": 95.557
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 27.2941
            },
            {
              "name": "wheelbase",
              "value": 414.6537
            },
            {
              "name": "carlength",
              "value": 435.0994
            },
            {
              "name": "carwidth",
              "value": 646.6333
            },
            {
              "name": "carheight",
              "value": 58.106
            },
            {
              "name": "curbweight",
              "value": 456.6171
            },
            {
              "name": "cylindernumber",
              "value": 534.7958
            },
            {
              "name": "enginesize",
              "value": 466.9743
            },
            {
              "name": "boreratio",
              "value": -47.9979
            },
            {
              "name": "stroke",
              "value": 16.9711
            },
            {
              "name": "compressionratio",
              "value": -0.238
            },
            {
              "name": "horsepower",
              "value": 371.9479
            },
            {
              "name": "peakrpm",
              "value": 91.6295
            },
            {
              "name": "citympg",
              "value": -242.5674
            },
            {
              "name": "highwaympg",
              "value": -272.3852
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 5985.6910737441085,
              "r2": 0.5371973255643187,
              "train_rmse": 3799.3834178418842,
              "train_r2": 0.5389985566598852
            },
            {
              "k": 2,
              "added": "horsepower",
              "rmse": 5276.019447842828,
              "r2": 0.6404328251385345,
              "train_rmse": 3233.4566324892908,
              "train_r2": 0.6661048426933763
            },
            {
              "k": 3,
              "added": "carwidth",
              "rmse": 5061.513059106885,
              "r2": 0.6690762128853718,
              "train_rmse": 2623.3825534025837,
              "train_r2": 0.7802143714380169
            },
            {
              "k": 4,
              "added": "cylindernumber",
              "rmse": 4909.8989847633975,
              "r2": 0.688604468174647,
              "train_rmse": 2524.65471353283,
              "train_r2": 0.7964458228576334
            },
            {
              "k": 5,
              "added": "drivewheel",
              "rmse": 4771.667056530093,
              "r2": 0.7058915322130389,
              "train_rmse": 2442.3110805781366,
              "train_r2": 0.8095074484986806
            },
            {
              "k": 6,
              "added": "brand",
              "rmse": 4616.825153868399,
              "r2": 0.7246696306713817,
              "train_rmse": 1625.3191222621087,
              "train_r2": 0.9156367447441731
            },
            {
              "k": 7,
              "added": "curbweight",
              "rmse": 4586.636963165736,
              "r2": 0.7282584828971135,
              "train_rmse": 1513.2043004681059,
              "train_r2": 0.9268741086297121
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 4581.031165336164,
              "r2": 0.7289223231406639,
              "train_rmse": 1514.7966097162798,
              "train_r2": 0.9267201303518284
            },
            {
              "k": 9,
              "added": "peakrpm",
              "rmse": 4572.669682959742,
              "r2": 0.7299109838072169,
              "train_rmse": 1487.9723250654686,
              "train_r2": 0.9292924569148737
            },
            {
              "k": 10,
              "added": "fueltype",
              "rmse": 4570.0997081941405,
              "r2": 0.7302144944238691,
              "train_rmse": 1472.257250375256,
              "train_r2": 0.9307781116175577
            },
            {
              "k": 11,
              "added": "symboling",
              "rmse": 4569.820326142245,
              "r2": 0.7302474787914108,
              "train_rmse": 1471.6579894394918,
              "train_r2": 0.9308344516780729
            },
            {
              "k": 12,
              "added": "enginelocation",
              "rmse": 4569.820326142245,
              "r2": 0.7302474787914108,
              "train_rmse": 1471.6579894394915,
              "train_r2": 0.9308344516780729
            },
            {
              "k": 13,
              "added": "compressionratio",
              "rmse": 4570.083524581341,
              "r2": 0.7302164051464831,
              "train_rmse": 1472.0933360698857,
              "train_r2": 0.9307935244485922
            },
            {
              "k": 14,
              "added": "stroke",
              "rmse": 4573.052284597621,
              "r2": 0.7298657844684114,
              "train_rmse": 1471.4520941602493,
              "train_r2": 0.9308538038153082
            },
            {
              "k": 15,
              "added": "carheight",
              "rmse": 4577.500750405316,
              "r2": 0.7293399792867612,
              "train_rmse": 1472.0125905849425,
              "train_r2": 0.9308011163003268
            },
            {
              "k": 16,
              "added": "doornumber",
              "rmse": 4574.479125437749,
              "r2": 0.7296971886870814,
              "train_rmse": 1471.559554754866,
              "train_r2": 0.9308437039109858
            },
            {
              "k": 17,
              "added": "carbody",
              "rmse": 4588.674648687594,
              "r2": 0.7280169783874808,
              "train_rmse": 1471.0619269292363,
              "train_r2": 0.9308904682819463
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 4614.262586355994,
              "r2": 0.724975189936768,
              "train_rmse": 1455.2497071111172,
              "train_r2": 0.9323681791122687
            },
            {
              "k": 19,
              "added": "carlength",
              "rmse": 4655.417616269569,
              "r2": 0.7200473688045284,
              "train_rmse": 1427.879651882784,
              "train_r2": 0.9348882678966772
            },
            {
              "k": 20,
              "added": "enginetype",
              "rmse": 4698.604735257698,
              "r2": 0.7148291786753365,
              "train_rmse": 1409.787133901238,
              "train_r2": 0.9365278623825126
            },
            {
              "k": 21,
              "added": "highwaympg",
              "rmse": 4740.708683467452,
              "r2": 0.7096954786092988,
              "train_rmse": 1410.9945569608471,
              "train_r2": 0.9364190934212382
            },
            {
              "k": 22,
              "added": "wheelbase",
              "rmse": 4785.886557698113,
              "r2": 0.7041360421861006,
              "train_rmse": 1404.1033526101946,
              "train_r2": 0.9370386267460414
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 4872.711853360315,
              "r2": 0.6933035685076597,
              "train_rmse": 1347.091863613372,
              "train_r2": 0.9420477282320378
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 4999.73079014773,
              "r2": 0.6771056072902886,
              "train_rmse": 1269.4638315179232,
              "train_r2": 0.9485344399787647
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "alpha": 31.6228
          },
          "converged": true,
          "test": {
            "mse": 14595759.336905468,
            "rmse": 3820.4396784801443,
            "mae": 2457.9758427742627,
            "r2": 0.8114641443735335,
            "adj_r2": 0.5286603609338338,
            "mape": 19.4628220001646,
            "max_error": 16542.22084078546
          },
          "train": {
            "mse": 1881043.3331668987,
            "rmse": 1371.5113317675864,
            "mae": 966.8322462188287,
            "r2": 0.967363433387929,
            "adj_r2": 0.9531220225026616,
            "mape": 8.1137428440579,
            "max_error": 4830.324089543137
          },
          "cv_rmse": 3154.7645606756873,
          "predictions": [
            5924.86,
            18650.28,
            16004.37,
            -308.46,
            9886.79,
            15330.57,
            4897.0,
            7364.66,
            17734.73,
            7925.44,
            19980.91,
            27828.08,
            11374.33,
            13473.25,
            4699.03,
            13508.45,
            12392.77,
            18955.13,
            10582.62,
            6378.35,
            9965.66,
            13351.17,
            12378.3,
            13721.77,
            19172.28,
            5493.98,
            7704.08,
            13954.03,
            7619.21,
            6889.18,
            9278.3,
            10536.59,
            19476.66,
            12157.82,
            7222.2,
            24772.78,
            8460.4,
            17505.22,
            5973.06,
            35823.9,
            4410.3
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": -2.4977
            },
            {
              "name": "brand_audi",
              "value": 405.2891
            },
            {
              "name": "brand_bmw",
              "value": 536.7997
            },
            {
              "name": "brand_buick",
              "value": 1066.9528
            },
            {
              "name": "brand_chevrolet",
              "value": 32.0238
            },
            {
              "name": "brand_dodge",
              "value": -64.784
            },
            {
              "name": "brand_honda",
              "value": 137.9184
            },
            {
              "name": "brand_isuzu",
              "value": -278.5103
            },
            {
              "name": "brand_jaguar",
              "value": 760.0228
            },
            {
              "name": "brand_mazda",
              "value": -252.8576
            },
            {
              "name": "brand_mercury",
              "value": -90.4973
            },
            {
              "name": "brand_mitsubishi",
              "value": -275.8905
            },
            {
              "name": "brand_nissan",
              "value": -163.1656
            },
            {
              "name": "brand_peugeot",
              "value": -408.2755
            },
            {
              "name": "brand_plymouth",
              "value": -211.7423
            },
            {
              "name": "brand_porsche",
              "value": 478.416
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 231.3599
            },
            {
              "name": "brand_subaru",
              "value": -256.6631
            },
            {
              "name": "brand_toyota",
              "value": -186.0621
            },
            {
              "name": "brand_volkswagen",
              "value": -345.8499
            },
            {
              "name": "brand_volvo",
              "value": 47.7634
            },
            {
              "name": "fueltype_diesel",
              "value": 24.8301
            },
            {
              "name": "fueltype_gas",
              "value": -24.8301
            },
            {
              "name": "aspiration_std",
              "value": -151.2362
            },
            {
              "name": "aspiration_turbo",
              "value": 151.2362
            },
            {
              "name": "doornumber_four",
              "value": 65.0893
            },
            {
              "name": "doornumber_two",
              "value": -65.0893
            },
            {
              "name": "carbody_convertible",
              "value": 29.1287
            },
            {
              "name": "carbody_hardtop",
              "value": 285.4077
            },
            {
              "name": "carbody_hatchback",
              "value": -67.025
            },
            {
              "name": "carbody_sedan",
              "value": 72.9694
            },
            {
              "name": "carbody_wagon",
              "value": -202.672
            },
            {
              "name": "drivewheel_4wd",
              "value": -44.1384
            },
            {
              "name": "drivewheel_fwd",
              "value": -275.0046
            },
            {
              "name": "drivewheel_rwd",
              "value": 305.022
            },
            {
              "name": "enginelocation_front",
              "value": -478.416
            },
            {
              "name": "enginelocation_rear",
              "value": 478.416
            },
            {
              "name": "enginetype_dohc",
              "value": 215.6233
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -408.2755
            },
            {
              "name": "enginetype_ohc",
              "value": 15.3328
            },
            {
              "name": "enginetype_ohcf",
              "value": -64.5706
            },
            {
              "name": "enginetype_ohcv",
              "value": 226.3242
            },
            {
              "name": "enginetype_rotor",
              "value": 133.9664
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 53.3471
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -277.5345
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 133.9664
            },
            {
              "name": "fuelsystem_idi",
              "value": 24.8301
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 216.3494
            },
            {
              "name": "fuelsystem_spdi",
              "value": -38.166
            },
            {
              "name": "fuelsystem_spfi",
              "value": 39.2269
            },
            {
              "name": "symboling",
              "value": 29.3205
            },
            {
              "name": "wheelbase",
              "value": 570.5113
            },
            {
              "name": "carlength",
              "value": 535.0447
            },
            {
              "name": "carwidth",
              "value": 713.3546
            },
            {
              "name": "carheight",
              "value": -24.0857
            },
            {
              "name": "curbweight",
              "value": 693.854
            },
            {
              "name": "cylindernumber",
              "value": 746.7918
            },
            {
              "name": "enginesize",
              "value": 953.6613
            },
            {
              "name": "boreratio",
              "value": 52.4305
            },
            {
              "name": "stroke",
              "value": 125.0749
            },
            {
              "name": "compressionratio",
              "value": 3.012
            },
            {
              "name": "horsepower",
              "value": 596.762
            },
            {
              "name": "peakrpm",
              "value": -166.9024
            },
            {
              "name": "citympg",
              "value": -224.5716
            },
            {
              "name": "highwaympg",
              "value": -239.4517
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 5074.631828192526,
              "r2": 0.6673585688725464,
              "train_rmse": 3824.271811373861,
              "train_r2": 0.7462516840428417
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 4065.9845582327894,
              "r2": 0.7864504245945142,
              "train_rmse": 2191.0219147243834,
              "train_r2": 0.9167088023547074
            },
            {
              "k": 3,
              "added": "horsepower",
              "rmse": 3641.2410286310624,
              "r2": 0.8287359863850327,
              "train_rmse": 1845.5318205358542,
              "train_r2": 0.9409052718186356
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3500.173944943179,
              "r2": 0.8417489801096374,
              "train_rmse": 1848.5962218475254,
              "train_r2": 0.9407088619758353
            },
            {
              "k": 5,
              "added": "curbweight",
              "rmse": 3384.0341938308084,
              "r2": 0.852076645194945,
              "train_rmse": 1607.8250525769065,
              "train_r2": 0.9551478519699879
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3359.504733070511,
              "r2": 0.8542133431395604,
              "train_rmse": 1663.2211359986138,
              "train_r2": 0.9520039325872252
            },
            {
              "k": 7,
              "added": "peakrpm",
              "rmse": 3353.640968331739,
              "r2": 0.8547218184534875,
              "train_rmse": 1661.987697471604,
              "train_r2": 0.9520750935965329
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 3351.042978939441,
              "r2": 0.8549468186753234,
              "train_rmse": 1658.6144221142588,
              "train_r2": 0.9522694390112132
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3349.551776763864,
              "r2": 0.8550758862484672,
              "train_rmse": 1657.5465214666394,
              "train_r2": 0.9523308819690046
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 3351.934562998281,
              "r2": 0.8548696222266607,
              "train_rmse": 1660.2865704839962,
              "train_r2": 0.9521731504337159
            },
            {
              "k": 11,
              "added": "symboling",
              "rmse": 3357.843941695136,
              "r2": 0.8543574485327955,
              "train_rmse": 1656.5676349938435,
              "train_r2": 0.9523871686259112
            },
            {
              "k": 12,
              "added": "wheelbase",
              "rmse": 3371.789740724673,
              "r2": 0.8531451709078512,
              "train_rmse": 1566.7468618670346,
              "train_r2": 0.9574104225751394
            },
            {
              "k": 13,
              "added": "doornumber",
              "rmse": 3385.205165239062,
              "r2": 0.8519742561659707,
              "train_rmse": 1559.9480305513828,
              "train_r2": 0.9577792518921223
            },
            {
              "k": 14,
              "added": "enginetype",
              "rmse": 3398.204718046541,
              "r2": 0.8508352036838136,
              "train_rmse": 1513.5213606688135,
              "train_r2": 0.9602549751112546
            },
            {
              "k": 15,
              "added": "stroke",
              "rmse": 3411.7263230899825,
              "r2": 0.8496457755057657,
              "train_rmse": 1505.793257270898,
              "train_r2": 0.9606598184126172
            },
            {
              "k": 16,
              "added": "boreratio",
              "rmse": 3445.0888841727724,
              "r2": 0.8466908326301379,
              "train_rmse": 1518.2334987974518,
              "train_r2": 0.9600071086542818
            },
            {
              "k": 17,
              "added": "carlength",
              "rmse": 3486.566465588288,
              "r2": 0.8429770400194232,
              "train_rmse": 1500.5224867376048,
              "train_r2": 0.9609347434954485
            },
            {
              "k": 18,
              "added": "aspiration",
              "rmse": 3537.467731281195,
              "r2": 0.8383587366129935,
              "train_rmse": 1455.9182523613538,
              "train_r2": 0.9632227166862375
            },
            {
              "k": 19,
              "added": "carwidth",
              "rmse": 3572.1957235228365,
              "r2": 0.8351694321433815,
              "train_rmse": 1427.350195659987,
              "train_r2": 0.9646518457210711
            },
            {
              "k": 20,
              "added": "highwaympg",
              "rmse": 3607.174966015668,
              "r2": 0.8319255576695327,
              "train_rmse": 1446.5894141739886,
              "train_r2": 0.9636925097492455
            },
            {
              "k": 21,
              "added": "citympg",
              "rmse": 3636.4662906853396,
              "r2": 0.8291848468854927,
              "train_rmse": 1459.580318106023,
              "train_r2": 0.963037472480005
            },
            {
              "k": 22,
              "added": "drivewheel",
              "rmse": 3668.736459176418,
              "r2": 0.826139752424669,
              "train_rmse": 1448.7943151923923,
              "train_r2": 0.9635817451726755
            },
            {
              "k": 23,
              "added": "enginelocation",
              "rmse": 3732.268077493037,
              "r2": 0.8200661291468373,
              "train_rmse": 1370.5971100889028,
              "train_r2": 0.9674069286353029
            },
            {
              "k": 24,
              "added": "fuelsystem",
              "rmse": 3820.439678480145,
              "r2": 0.8114641443735334,
              "train_rmse": 1371.5113317675864,
              "train_r2": 0.967363433387929
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "alpha": 31.6228
          },
          "converged": true,
          "test": {
            "mse": 12462061.458781201,
            "rmse": 3530.164508741937,
            "mae": 2287.3446416844,
            "r2": 0.8390254754296966,
            "adj_r2": 0.5975636885742416,
            "mape": 18.870020608505627,
            "max_error": 13746.1172771263
          },
          "train": {
            "mse": 2145358.9510440608,
            "rmse": 1464.7043903272977,
            "mae": 1067.586302447319,
            "r2": 0.9642731349733635,
            "adj_r2": 0.9552474006508449,
            "mape": 8.719848402935543,
            "max_error": 6570.757342396893
          },
          "cv_rmse": 2222.0324426372154,
          "predictions": [
            5919.51,
            18683.86,
            15371.76,
            -1602.05,
            10253.6,
            14870.51,
            5324.15,
            7033.17,
            17666.81,
            7211.82,
            21522.06,
            30627.65,
            12363.02,
            14318.81,
            4258.69,
            13809.29,
            12077.31,
            18596.5,
            9834.18,
            6142.77,
            10281.79,
            12964.86,
            12139.5,
            14061.81,
            19582.7,
            5346.65,
            7297.28,
            13423.31,
            7265.94,
            6635.28,
            9183.9,
            10518.14,
            20661.02,
            11419.71,
            7219.55,
            27568.88,
            11135.87,
            16143.31,
            5639.89,
            35567.7,
            3795.61
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": -4.0035
            },
            {
              "name": "brand_audi",
              "value": 229.9811
            },
            {
              "name": "brand_bmw",
              "value": 989.2742
            },
            {
              "name": "brand_buick",
              "value": 938.0881
            },
            {
              "name": "brand_chevrolet",
              "value": 12.1434
            },
            {
              "name": "brand_dodge",
              "value": -116.4698
            },
            {
              "name": "brand_honda",
              "value": 58.0497
            },
            {
              "name": "brand_isuzu",
              "value": -300.4625
            },
            {
              "name": "brand_jaguar",
              "value": 536.6077
            },
            {
              "name": "brand_mazda",
              "value": -174.4403
            },
            {
              "name": "brand_mercury",
              "value": -164.3729
            },
            {
              "name": "brand_mitsubishi",
              "value": -230.638
            },
            {
              "name": "brand_nissan",
              "value": -177.4748
            },
            {
              "name": "brand_peugeot",
              "value": -418.0465
            },
            {
              "name": "brand_plymouth",
              "value": -240.1014
            },
            {
              "name": "brand_porsche",
              "value": 566.2251
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 99.8829
            },
            {
              "name": "brand_subaru",
              "value": -228.7141
            },
            {
              "name": "brand_toyota",
              "value": -286.8296
            },
            {
              "name": "brand_volkswagen",
              "value": -299.5203
            },
            {
              "name": "brand_volvo",
              "value": -36.319
            },
            {
              "name": "fueltype_diesel",
              "value": 52.7427
            },
            {
              "name": "fueltype_gas",
              "value": -52.7427
            },
            {
              "name": "aspiration_std",
              "value": -175.2978
            },
            {
              "name": "aspiration_turbo",
              "value": 175.2978
            },
            {
              "name": "doornumber_four",
              "value": 123.582
            },
            {
              "name": "doornumber_two",
              "value": -123.582
            },
            {
              "name": "carbody_convertible",
              "value": 431.4517
            },
            {
              "name": "carbody_hardtop",
              "value": 114.5909
            },
            {
              "name": "carbody_hatchback",
              "value": -59.5524
            },
            {
              "name": "carbody_sedan",
              "value": 46.3672
            },
            {
              "name": "carbody_wagon",
              "value": -269.5075
            },
            {
              "name": "drivewheel_4wd",
              "value": -54.1442
            },
            {
              "name": "drivewheel_fwd",
              "value": -423.2303
            },
            {
              "name": "drivewheel_rwd",
              "value": 455.8106
            },
            {
              "name": "enginelocation_front",
              "value": -566.2251
            },
            {
              "name": "enginelocation_rear",
              "value": 566.2251
            },
            {
              "name": "enginetype_dohc",
              "value": 90.8877
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -418.0465
            },
            {
              "name": "enginetype_ohc",
              "value": 128.1329
            },
            {
              "name": "enginetype_ohcf",
              "value": 71.6929
            },
            {
              "name": "enginetype_ohcv",
              "value": -106.9017
            },
            {
              "name": "enginetype_rotor",
              "value": 186.7986
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -17.3455
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -162.5663
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 186.7986
            },
            {
              "name": "fuelsystem_idi",
              "value": 52.7427
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 113.2377
            },
            {
              "name": "fuelsystem_spdi",
              "value": -106.2077
            },
            {
              "name": "fuelsystem_spfi",
              "value": 40.2568
            },
            {
              "name": "symboling",
              "value": 116.3082
            },
            {
              "name": "wheelbase",
              "value": 650.7647
            },
            {
              "name": "carlength",
              "value": 421.9594
            },
            {
              "name": "carwidth",
              "value": 763.999
            },
            {
              "name": "carheight",
              "value": 41.4457
            },
            {
              "name": "curbweight",
              "value": 791.678
            },
            {
              "name": "cylindernumber",
              "value": 792.5024
            },
            {
              "name": "enginesize",
              "value": 1120.427
            },
            {
              "name": "boreratio",
              "value": 2.9613
            },
            {
              "name": "stroke",
              "value": 141.6604
            },
            {
              "name": "compressionratio",
              "value": -17.2447
            },
            {
              "name": "horsepower",
              "value": 844.1532
            },
            {
              "name": "peakrpm",
              "value": 42.3839
            },
            {
              "name": "citympg",
              "value": -196.0699
            },
            {
              "name": "highwaympg",
              "value": -172.4815
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4597.920630558331,
              "r2": 0.7269198059635089,
              "train_rmse": 3898.375276712478,
              "train_r2": 0.7469174330024535
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3621.298960723679,
              "r2": 0.8306067804778279,
              "train_rmse": 2285.880245820344,
              "train_r2": 0.9129834437560636
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3410.1061627837535,
              "r2": 0.8497885420019322,
              "train_rmse": 2099.258375109647,
              "train_r2": 0.9266117162235326
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3268.0287284161723,
              "r2": 0.8620445082278192,
              "train_rmse": 2107.53898877191,
              "train_r2": 0.9260316079512341
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 3171.272106527535,
              "r2": 0.8700924842683049,
              "train_rmse": 1818.36800701949,
              "train_r2": 0.9449371728691768
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 3155.6361980011457,
              "r2": 0.8713703402896451,
              "train_rmse": 1813.963250876254,
              "train_r2": 0.9452036146088194
            },
            {
              "k": 7,
              "added": "enginelocation",
              "rmse": 3145.3278075837698,
              "r2": 0.8722093463920633,
              "train_rmse": 1804.4944045154236,
              "train_r2": 0.9457741932457354
            },
            {
              "k": 8,
              "added": "curbweight",
              "rmse": 3136.933621431102,
              "r2": 0.8728905263533258,
              "train_rmse": 1607.2100718560037,
              "train_r2": 0.9569829887282396
            },
            {
              "k": 9,
              "added": "cylindernumber",
              "rmse": 3121.165889299367,
              "r2": 0.8741651411634894,
              "train_rmse": 1607.8168451920574,
              "train_r2": 0.9569505019948817
            },
            {
              "k": 10,
              "added": "peakrpm",
              "rmse": 3124.549610099516,
              "r2": 0.8738921528967658,
              "train_rmse": 1607.672051178521,
              "train_r2": 0.9569582554015477
            },
            {
              "k": 11,
              "added": "fueltype",
              "rmse": 3124.385899874516,
              "r2": 0.8739053673473269,
              "train_rmse": 1603.0078739106877,
              "train_r2": 0.9572076384923417
            },
            {
              "k": 12,
              "added": "compressionratio",
              "rmse": 3123.2314841201273,
              "r2": 0.8739985304474921,
              "train_rmse": 1601.6904853831136,
              "train_r2": 0.957277945073171
            },
            {
              "k": 13,
              "added": "carheight",
              "rmse": 3135.494446611943,
              "r2": 0.8730071311735189,
              "train_rmse": 1602.1335146428064,
              "train_r2": 0.9572543078746358
            },
            {
              "k": 14,
              "added": "carwidth",
              "rmse": 3143.825998764904,
              "r2": 0.8723313504086107,
              "train_rmse": 1525.0993976352688,
              "train_r2": 0.9612660986889392
            },
            {
              "k": 15,
              "added": "boreratio",
              "rmse": 3165.121119190964,
              "r2": 0.8705959318004022,
              "train_rmse": 1542.5064097912273,
              "train_r2": 0.9603768592284905
            },
            {
              "k": 16,
              "added": "wheelbase",
              "rmse": 3181.1977171938843,
              "r2": 0.8692780292398337,
              "train_rmse": 1497.8963990484203,
              "train_r2": 0.9626355584153452
            },
            {
              "k": 17,
              "added": "doornumber",
              "rmse": 3199.6835907244213,
              "r2": 0.8677543698016952,
              "train_rmse": 1490.686928187701,
              "train_r2": 0.962994367725005
            },
            {
              "k": 18,
              "added": "stroke",
              "rmse": 3221.2115325085447,
              "r2": 0.8659688472120353,
              "train_rmse": 1489.6981423437605,
              "train_r2": 0.9630434437706835
            },
            {
              "k": 19,
              "added": "carlength",
              "rmse": 3249.658340666043,
              "r2": 0.8635911120909123,
              "train_rmse": 1507.8468331999538,
              "train_r2": 0.9621374901738154
            },
            {
              "k": 20,
              "added": "aspiration",
              "rmse": 3288.9950784944876,
              "r2": 0.8602686967615529,
              "train_rmse": 1472.0929000645538,
              "train_r2": 0.9639117868834187
            },
            {
              "k": 21,
              "added": "highwaympg",
              "rmse": 3336.6677807449737,
              "r2": 0.8561886384902238,
              "train_rmse": 1491.0789111470647,
              "train_r2": 0.9629749035650503
            },
            {
              "k": 22,
              "added": "citympg",
              "rmse": 3365.494999322278,
              "r2": 0.8536929810369609,
              "train_rmse": 1502.3182362047376,
              "train_r2": 0.9624146307960957
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 3419.902220115632,
              "r2": 0.8489242911480743,
              "train_rmse": 1500.7208786221688,
              "train_r2": 0.9624945144790269
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3530.164508741937,
              "r2": 0.8390254754296966,
              "train_rmse": 1464.7043903272975,
              "train_r2": 0.9642731349733635
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "alpha": 10.0
          },
          "converged": true,
          "test": {
            "mse": 10926710.223622622,
            "rmse": 3305.557475468037,
            "mae": 1960.245115473736,
            "r2": 0.8588578631887802,
            "adj_r2": 0.6471446579719505,
            "mape": 15.69523672958509,
            "max_error": 13313.867413051623
          },
          "train": {
            "mse": 1866507.9115404862,
            "rmse": 1366.2020024654064,
            "mae": 1034.678602090329,
            "r2": 0.96890708838155,
            "adj_r2": 0.9635385281021055,
            "mape": 8.431070533040373,
            "max_error": 5290.617567517569
          },
          "cv_rmse": 1947.523057384285,
          "predictions": [
            6382.07,
            16881.75,
            14759.75,
            -624.62,
            10332.33,
            11690.1,
            5948.69,
            6283.55,
            17072.17,
            7398.87,
            21684.77,
            31244.54,
            12777.2,
            13213.81,
            5508.27,
            12260.84,
            11202.2,
            18795.37,
            9169.87,
            6637.35,
            10406.22,
            13539.29,
            11701.89,
            12632.24,
            18613.41,
            5995.28,
            7055.31,
            14041.93,
            7146.75,
            6369.18,
            8944.15,
            10419.56,
            20872.4,
            10271.3,
            7308.4,
            28001.13,
            12364.81,
            16109.77,
            5576.29,
            34248.51,
            4892.04
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 67.6569
            },
            {
              "name": "brand_audi",
              "value": 158.2573
            },
            {
              "name": "brand_bmw",
              "value": 1178.0677
            },
            {
              "name": "brand_buick",
              "value": 1251.6976
            },
            {
              "name": "brand_chevrolet",
              "value": -92.7024
            },
            {
              "name": "brand_dodge",
              "value": -339.1842
            },
            {
              "name": "brand_honda",
              "value": 67.8522
            },
            {
              "name": "brand_isuzu",
              "value": -234.7068
            },
            {
              "name": "brand_jaguar",
              "value": 710.3798
            },
            {
              "name": "brand_mazda",
              "value": -164.5204
            },
            {
              "name": "brand_mercury",
              "value": -130.6728
            },
            {
              "name": "brand_mitsubishi",
              "value": -486.6535
            },
            {
              "name": "brand_nissan",
              "value": -218.2623
            },
            {
              "name": "brand_peugeot",
              "value": -333.3723
            },
            {
              "name": "brand_plymouth",
              "value": -364.9478
            },
            {
              "name": "brand_porsche",
              "value": 696.9832
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 154.8123
            },
            {
              "name": "brand_subaru",
              "value": -225.4229
            },
            {
              "name": "brand_toyota",
              "value": -435.4233
            },
            {
              "name": "brand_volkswagen",
              "value": -264.8378
            },
            {
              "name": "brand_volvo",
              "value": 74.6358
            },
            {
              "name": "fueltype_diesel",
              "value": 58.771
            },
            {
              "name": "fueltype_gas",
              "value": -58.771
            },
            {
              "name": "aspiration_std",
              "value": -332.5291
            },
            {
              "name": "aspiration_turbo",
              "value": 332.5291
            },
            {
              "name": "doornumber_four",
              "value": 201.8465
            },
            {
              "name": "doornumber_two",
              "value": -201.8465
            },
            {
              "name": "carbody_convertible",
              "value": 657.6837
            },
            {
              "name": "carbody_hardtop",
              "value": -159.0381
            },
            {
              "name": "carbody_hatchback",
              "value": 7.0746
            },
            {
              "name": "carbody_sedan",
              "value": 10.3237
            },
            {
              "name": "carbody_wagon",
              "value": -286.3642
            },
            {
              "name": "drivewheel_4wd",
              "value": -71.3675
            },
            {
              "name": "drivewheel_fwd",
              "value": -309.899
            },
            {
              "name": "drivewheel_rwd",
              "value": 348.343
            },
            {
              "name": "enginelocation_front",
              "value": -696.9832
            },
            {
              "name": "enginelocation_rear",
              "value": 696.9832
            },
            {
              "name": "enginetype_dohc",
              "value": -48.3411
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -333.3723
            },
            {
              "name": "enginetype_ohc",
              "value": 55.6927
            },
            {
              "name": "enginetype_ohcf",
              "value": 132.4571
            },
            {
              "name": "enginetype_ohcv",
              "value": -216.4706
            },
            {
              "name": "enginetype_rotor",
              "value": 589.898
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -182.3594
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 45.437
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -69.0545
            },
            {
              "name": "fuelsystem_idi",
              "value": 58.771
            },
            {
              "name": "fuelsystem_mfi",
              "value": -87.8198
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 79.5737
            },
            {
              "name": "fuelsystem_spdi",
              "value": -136.2995
            },
            {
              "name": "fuelsystem_spfi",
              "value": 74.756
            },
            {
              "name": "symboling",
              "value": 361.7183
            },
            {
              "name": "wheelbase",
              "value": 963.6073
            },
            {
              "name": "carlength",
              "value": -45.1829
            },
            {
              "name": "carwidth",
              "value": 1032.7711
            },
            {
              "name": "carheight",
              "value": -20.5899
            },
            {
              "name": "curbweight",
              "value": 1187.0135
            },
            {
              "name": "cylindernumber",
              "value": 732.5136
            },
            {
              "name": "enginesize",
              "value": 1347.8465
            },
            {
              "name": "boreratio",
              "value": -329.9054
            },
            {
              "name": "stroke",
              "value": 74.8502
            },
            {
              "name": "compressionratio",
              "value": -238.6914
            },
            {
              "name": "horsepower",
              "value": 678.0823
            },
            {
              "name": "peakrpm",
              "value": 271.5461
            },
            {
              "name": "citympg",
              "value": -9.5057
            },
            {
              "name": "highwaympg",
              "value": 2.8019
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4189.7486119622445,
              "r2": 0.7732521416073508,
              "train_rmse": 3833.1583753133336,
              "train_r2": 0.755237385170199
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3350.8846448280565,
              "r2": 0.8549605256460366,
              "train_rmse": 2215.2012141647033,
              "train_r2": 0.9182556172511223
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3138.6798282201034,
              "r2": 0.8727489733396916,
              "train_rmse": 1946.8038050034518,
              "train_r2": 0.9368641647849923
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 3094.8192807503224,
              "r2": 0.8762805871981884,
              "train_rmse": 1947.807565054015,
              "train_r2": 0.9367990431056448
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 2916.2022230802136,
              "r2": 0.8901493740962296,
              "train_rmse": 1818.0271654794346,
              "train_r2": 0.944940496116329
            },
            {
              "k": 6,
              "added": "fueltype",
              "rmse": 2886.980960711575,
              "r2": 0.8923398199177723,
              "train_rmse": 1799.3204700061276,
              "train_r2": 0.9460677425790064
            },
            {
              "k": 7,
              "added": "symboling",
              "rmse": 2871.1466098260025,
              "r2": 0.8935175582471071,
              "train_rmse": 1797.3193749920665,
              "train_r2": 0.9461876362390824
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 2869.4814929649174,
              "r2": 0.8936410310746424,
              "train_rmse": 1795.2611722803476,
              "train_r2": 0.9463108122732745
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 2868.2498493114276,
              "r2": 0.8937323146296355,
              "train_rmse": 1793.1560108390431,
              "train_r2": 0.9464366526157816
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 2874.067705147602,
              "r2": 0.8933007782403689,
              "train_rmse": 1794.1353853348512,
              "train_r2": 0.9463781268636818
            },
            {
              "k": 11,
              "added": "peakrpm",
              "rmse": 2886.6276628433266,
              "r2": 0.8923661684010341,
              "train_rmse": 1793.912914927857,
              "train_r2": 0.9463914241214367
            },
            {
              "k": 12,
              "added": "wheelbase",
              "rmse": 2903.293779292677,
              "r2": 0.8911197198828762,
              "train_rmse": 1705.7814835348677,
              "train_r2": 0.9515294052342211
            },
            {
              "k": 13,
              "added": "stroke",
              "rmse": 2889.722711130253,
              "r2": 0.8921352342194191,
              "train_rmse": 1704.548898380867,
              "train_r2": 0.9515994289163326
            },
            {
              "k": 14,
              "added": "drivewheel",
              "rmse": 2935.2072752807594,
              "r2": 0.8887129032324885,
              "train_rmse": 1708.5175814089696,
              "train_r2": 0.951373785472842
            },
            {
              "k": 15,
              "added": "carlength",
              "rmse": 2993.463750634855,
              "r2": 0.8842515272980571,
              "train_rmse": 1707.6043203300078,
              "train_r2": 0.9514257563284141
            },
            {
              "k": 16,
              "added": "carwidth",
              "rmse": 3020.335000785878,
              "r2": 0.882164135249163,
              "train_rmse": 1628.7243266723237,
              "train_r2": 0.9558097230500259
            },
            {
              "k": 17,
              "added": "fuelsystem",
              "rmse": 3038.6315896319306,
              "r2": 0.8807321585573807,
              "train_rmse": 1622.2091398965035,
              "train_r2": 0.9561625538660189
            },
            {
              "k": 18,
              "added": "curbweight",
              "rmse": 3058.0217277234833,
              "r2": 0.8792051563522323,
              "train_rmse": 1559.426173530709,
              "train_r2": 0.9594900977135078
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 3080.6437725660935,
              "r2": 0.8774113601906669,
              "train_rmse": 1562.7307907975758,
              "train_r2": 0.959318224792412
            },
            {
              "k": 20,
              "added": "aspiration",
              "rmse": 3086.377281808322,
              "r2": 0.8769546263294486,
              "train_rmse": 1526.0337728553632,
              "train_r2": 0.9612064210722024
            },
            {
              "k": 21,
              "added": "citympg",
              "rmse": 3090.515858473846,
              "r2": 0.8766244177481765,
              "train_rmse": 1526.577542730934,
              "train_r2": 0.9611787696030133
            },
            {
              "k": 22,
              "added": "cylindernumber",
              "rmse": 3146.301708084124,
              "r2": 0.8721301974721959,
              "train_rmse": 1521.1722355277307,
              "train_r2": 0.9614531993891282
            },
            {
              "k": 23,
              "added": "carbody",
              "rmse": 3226.7102942287174,
              "r2": 0.8655108615029456,
              "train_rmse": 1388.9376097344984,
              "train_r2": 0.967863614154304
            },
            {
              "k": 24,
              "added": "doornumber",
              "rmse": 3305.557475468039,
              "r2": 0.8588578631887801,
              "train_rmse": 1366.2020024654066,
              "train_r2": 0.9689070883815499
            }
          ]
        }
      }
    },
    {
      "key": "lasso",
      "name": "Lasso 回歸",
      "en": "Lasso Regression (L1)",
      "module": "sklearn.linear_model.Lasso",
      "desc": "加上 L1 懲罰 α·Σ|β|，會把不重要特徵的係數壓成 0，等於自動做特徵選擇。",
      "grid": {
        "alpha": [
          0.001,
          0.0032,
          0.01,
          0.0316,
          0.1,
          0.3162,
          1.0,
          3.1623,
          10.0,
          31.6228,
          100.0,
          316.2278,
          1000.0,
          3162.2777,
          10000.0
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "alpha": 100.0
          },
          "converged": true,
          "test": {
            "mse": 22811902.55952227,
            "rmse": 4776.180750298535,
            "mae": 2625.077962775302,
            "r2": 0.705334853209565,
            "adj_r2": 0.2633371330239125,
            "mape": 17.00795754800463,
            "max_error": 23038.821895170207
          },
          "train": {
            "mse": 733764.1624056569,
            "rmse": 856.6003516259242,
            "mae": 688.331312586703,
            "r2": 0.9765667494587671,
            "adj_r2": 0.9390735485927945,
            "mape": 6.454205878285804,
            "max_error": 2056.565447760622
          },
          "cv_rmse": 2612.330792111583,
          "predictions": [
            6922.09,
            15902.85,
            17046.9,
            3380.67,
            10049.86,
            12896.18,
            6724.31,
            7207.84,
            16406.92,
            8110.73,
            12862.9,
            24188.34,
            11540.51,
            11296.55,
            6721.03,
            12640.96,
            11332.57,
            20116.16,
            9865.6,
            6642.02,
            12037.67,
            13664.44,
            11204.48,
            12965.96,
            16418.94,
            6181.5,
            7543.41,
            14116.94,
            7625.16,
            6857.44,
            9248.63,
            10678.04,
            15227.78,
            10951.51,
            6955.14,
            18276.18,
            8841.19,
            17846.89,
            6673.98,
            34861.6,
            6651.25
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 1097.2943
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 2180.8611
            },
            {
              "name": "brand_chevrolet",
              "value": -0.0
            },
            {
              "name": "brand_dodge",
              "value": 0.0
            },
            {
              "name": "brand_honda",
              "value": 0.0
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 0.0
            },
            {
              "name": "brand_mazda",
              "value": -0.0
            },
            {
              "name": "brand_mercury",
              "value": -73.3694
            },
            {
              "name": "brand_mitsubishi",
              "value": -61.625
            },
            {
              "name": "brand_nissan",
              "value": 0.0
            },
            {
              "name": "brand_peugeot",
              "value": -110.8926
            },
            {
              "name": "brand_plymouth",
              "value": 0.0
            },
            {
              "name": "brand_porsche",
              "value": 0.0
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 476.2941
            },
            {
              "name": "brand_subaru",
              "value": -211.4519
            },
            {
              "name": "brand_toyota",
              "value": 0.0
            },
            {
              "name": "brand_volkswagen",
              "value": -152.8441
            },
            {
              "name": "brand_volvo",
              "value": 103.8942
            },
            {
              "name": "fueltype_diesel",
              "value": 0.0
            },
            {
              "name": "fueltype_gas",
              "value": -0.0
            },
            {
              "name": "aspiration_std",
              "value": -316.4172
            },
            {
              "name": "aspiration_turbo",
              "value": 0.0
            },
            {
              "name": "doornumber_four",
              "value": -0.0
            },
            {
              "name": "doornumber_two",
              "value": 0.0
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 0.0
            },
            {
              "name": "carbody_sedan",
              "value": 0.0
            },
            {
              "name": "carbody_wagon",
              "value": -43.5801
            },
            {
              "name": "drivewheel_4wd",
              "value": -0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -0.0
            },
            {
              "name": "drivewheel_rwd",
              "value": 253.5126
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": 0.0
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -0.0
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": -44.9978
            },
            {
              "name": "enginetype_ohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_rotor",
              "value": 0.0
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -486.5082
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_idi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -0.0
            },
            {
              "name": "fuelsystem_spdi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 0.0
            },
            {
              "name": "carlength",
              "value": 158.8174
            },
            {
              "name": "carwidth",
              "value": 842.5386
            },
            {
              "name": "carheight",
              "value": -0.0
            },
            {
              "name": "curbweight",
              "value": 970.1437
            },
            {
              "name": "cylindernumber",
              "value": 0.0
            },
            {
              "name": "enginesize",
              "value": 34.4601
            },
            {
              "name": "boreratio",
              "value": -0.0
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 1409.7021
            },
            {
              "name": "peakrpm",
              "value": 0.0
            },
            {
              "name": "citympg",
              "value": -0.0
            },
            {
              "name": "highwaympg",
              "value": -0.0
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4415.569569407608,
              "r2": 0.7481507129756698,
              "train_rmse": 3218.4685765120507,
              "train_r2": 0.669193080035501
            },
            {
              "k": 2,
              "added": "enginetype",
              "rmse": 3998.9225019268156,
              "r2": 0.7934366645028628,
              "train_rmse": 2719.889053524978,
              "train_r2": 0.763746409454578
            },
            {
              "k": 3,
              "added": "stroke",
              "rmse": 3603.765951645252,
              "r2": 0.8322430900590307,
              "train_rmse": 2505.31989377596,
              "train_r2": 0.7995516834594847
            },
            {
              "k": 4,
              "added": "peakrpm",
              "rmse": 3347.2803899582877,
              "r2": 0.8552723705131879,
              "train_rmse": 2366.6428461905525,
              "train_r2": 0.8211283616605078
            },
            {
              "k": 5,
              "added": "carbody",
              "rmse": 3241.7706124691344,
              "r2": 0.864252504958876,
              "train_rmse": 2298.715213883967,
              "train_r2": 0.8312489904806888
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 3226.5596727080256,
              "r2": 0.8655234170061774,
              "train_rmse": 2269.64599535358,
              "train_r2": 0.8354900057021805
            },
            {
              "k": 7,
              "added": "fueltype",
              "rmse": 3226.5475461313945,
              "r2": 0.8655244278274172,
              "train_rmse": 2269.6474704735438,
              "train_r2": 0.8354897918608535
            },
            {
              "k": 8,
              "added": "enginelocation",
              "rmse": 3226.5475461313945,
              "r2": 0.8655244278274172,
              "train_rmse": 2269.647470473544,
              "train_r2": 0.8354897918608535
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3226.574109624393,
              "r2": 0.8655222135996253,
              "train_rmse": 2269.6558027909946,
              "train_r2": 0.8354885839606734
            },
            {
              "k": 10,
              "added": "doornumber",
              "rmse": 3229.70180064513,
              "r2": 0.8652613742026856,
              "train_rmse": 2269.707022987582,
              "train_r2": 0.8354811586919256
            },
            {
              "k": 11,
              "added": "boreratio",
              "rmse": 3256.441118033658,
              "r2": 0.8630210849652076,
              "train_rmse": 2252.586016024212,
              "train_r2": 0.8379538166448093
            },
            {
              "k": 12,
              "added": "carheight",
              "rmse": 3310.9866483198225,
              "r2": 0.8583938480561333,
              "train_rmse": 2206.5539168731552,
              "train_r2": 0.8445090464377671
            },
            {
              "k": 13,
              "added": "citympg",
              "rmse": 3454.123646278583,
              "r2": 0.8458856701895184,
              "train_rmse": 2214.812603704232,
              "train_r2": 0.8433429256009939
            },
            {
              "k": 14,
              "added": "drivewheel",
              "rmse": 3553.4149414953367,
              "r2": 0.8368980660366014,
              "train_rmse": 1971.6354052656063,
              "train_r2": 0.8758549934166153
            },
            {
              "k": 15,
              "added": "horsepower",
              "rmse": 3567.601891981664,
              "r2": 0.8355931026470954,
              "train_rmse": 1951.5792490589083,
              "train_r2": 0.8783678390681042
            },
            {
              "k": 16,
              "added": "highwaympg",
              "rmse": 3633.6929451228734,
              "r2": 0.8294452913744621,
              "train_rmse": 1958.8037645906456,
              "train_r2": 0.8774656364853972
            },
            {
              "k": 17,
              "added": "curbweight",
              "rmse": 3818.8963068750563,
              "r2": 0.8116164420857004,
              "train_rmse": 1954.40659459667,
              "train_r2": 0.8780151552024962
            },
            {
              "k": 18,
              "added": "aspiration",
              "rmse": 4020.746926639961,
              "r2": 0.7911758416524034,
              "train_rmse": 1869.1699180383825,
              "train_r2": 0.8884232761980346
            },
            {
              "k": 19,
              "added": "fuelsystem",
              "rmse": 4078.8405434357605,
              "r2": 0.7850978712919251,
              "train_rmse": 1806.6279103785325,
              "train_r2": 0.8957650242132696
            },
            {
              "k": 20,
              "added": "cylindernumber",
              "rmse": 4300.466126867801,
              "r2": 0.7611098050458724,
              "train_rmse": 1216.0272356886885,
              "train_r2": 0.9527760137959614
            },
            {
              "k": 21,
              "added": "carlength",
              "rmse": 4430.326777371399,
              "r2": 0.7464644965866103,
              "train_rmse": 1204.3263804768283,
              "train_r2": 0.953680438603368
            },
            {
              "k": 22,
              "added": "wheelbase",
              "rmse": 4446.306439362418,
              "r2": 0.7446322533543137,
              "train_rmse": 1214.9974676535858,
              "train_r2": 0.9528559612831499
            },
            {
              "k": 23,
              "added": "carwidth",
              "rmse": 4738.639984030592,
              "r2": 0.709948783255766,
              "train_rmse": 1274.3059299036724,
              "train_r2": 0.9481410824660066
            },
            {
              "k": 24,
              "added": "brand",
              "rmse": 4780.463961266511,
              "r2": 0.7048061132069914,
              "train_rmse": 856.6302373544282,
              "train_r2": 0.9765651143158934
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "alpha": 316.2278
          },
          "converged": true,
          "test": {
            "mse": 11845343.009054514,
            "rmse": 3441.7064094798257,
            "mae": 2308.9950823200197,
            "r2": 0.8469917304162289,
            "adj_r2": 0.6174793260405722,
            "mape": 17.65799803557498,
            "max_error": 14574.770465616348
          },
          "train": {
            "mse": 2773485.3202945404,
            "rmse": 1665.378431556786,
            "mae": 1269.9109205103437,
            "r2": 0.9518793444003224,
            "adj_r2": 0.9308812401386449,
            "mape": 10.651792260626655,
            "max_error": 4853.083693387023
          },
          "cv_rmse": 3345.741263137301,
          "predictions": [
            6527.14,
            17941.76,
            15791.66,
            1910.94,
            10960.03,
            14194.85,
            6023.47,
            7218.22,
            18842.1,
            7110.2,
            19632.63,
            35598.28,
            9066.46,
            11716.15,
            6304.67,
            13923.68,
            12724.36,
            18701.0,
            9700.4,
            6376.76,
            10729.67,
            14211.29,
            12393.02,
            14269.0,
            18562.43,
            6833.83,
            7516.72,
            14943.29,
            7603.58,
            6815.92,
            10192.84,
            11765.16,
            25097.5,
            11686.18,
            6919.73,
            26740.23,
            9779.99,
            15526.12,
            6253.86,
            37118.28,
            6230.52
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 463.4795
            },
            {
              "name": "brand_bmw",
              "value": 722.173
            },
            {
              "name": "brand_buick",
              "value": 1638.5437
            },
            {
              "name": "brand_chevrolet",
              "value": 0.0
            },
            {
              "name": "brand_dodge",
              "value": 0.0
            },
            {
              "name": "brand_honda",
              "value": 0.0
            },
            {
              "name": "brand_isuzu",
              "value": -0.0
            },
            {
              "name": "brand_jaguar",
              "value": 710.8919
            },
            {
              "name": "brand_mazda",
              "value": -0.0
            },
            {
              "name": "brand_mercury",
              "value": -0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -113.1518
            },
            {
              "name": "brand_nissan",
              "value": -0.0
            },
            {
              "name": "brand_peugeot",
              "value": -0.0
            },
            {
              "name": "brand_plymouth",
              "value": -0.0
            },
            {
              "name": "brand_porsche",
              "value": 973.6792
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 0.0
            },
            {
              "name": "brand_subaru",
              "value": -0.0
            },
            {
              "name": "brand_toyota",
              "value": -0.0
            },
            {
              "name": "brand_volkswagen",
              "value": -0.0
            },
            {
              "name": "brand_volvo",
              "value": 121.7165
            },
            {
              "name": "fueltype_diesel",
              "value": -0.0
            },
            {
              "name": "fueltype_gas",
              "value": 0.0
            },
            {
              "name": "aspiration_std",
              "value": 0.0
            },
            {
              "name": "aspiration_turbo",
              "value": -0.0
            },
            {
              "name": "doornumber_four",
              "value": 0.0
            },
            {
              "name": "doornumber_two",
              "value": -0.0
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": -0.0
            },
            {
              "name": "carbody_sedan",
              "value": 0.0
            },
            {
              "name": "carbody_wagon",
              "value": -0.0
            },
            {
              "name": "drivewheel_4wd",
              "value": -0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -0.0
            },
            {
              "name": "drivewheel_rwd",
              "value": 26.0454
            },
            {
              "name": "enginelocation_front",
              "value": -151.0203
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": 0.0
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -0.0
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": -0.0
            },
            {
              "name": "enginetype_ohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_rotor",
              "value": 0.0
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -213.3401
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_idi",
              "value": -0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 216.0998
            },
            {
              "name": "fuelsystem_spdi",
              "value": -0.0
            },
            {
              "name": "fuelsystem_spfi",
              "value": -0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 0.0
            },
            {
              "name": "carlength",
              "value": 279.8835
            },
            {
              "name": "carwidth",
              "value": 669.7952
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 1123.1907
            },
            {
              "name": "cylindernumber",
              "value": 0.0
            },
            {
              "name": "enginesize",
              "value": 1959.9724
            },
            {
              "name": "boreratio",
              "value": -0.0
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": -0.0
            },
            {
              "name": "horsepower",
              "value": 1499.4143
            },
            {
              "name": "peakrpm",
              "value": 0.0
            },
            {
              "name": "citympg",
              "value": -0.0
            },
            {
              "name": "highwaympg",
              "value": -0.0
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4328.71589166072,
              "r2": 0.7579609568182268,
              "train_rmse": 3312.369494943199,
              "train_r2": 0.8096367035189539
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3436.768448814348,
              "r2": 0.8474304702261183,
              "train_rmse": 2113.6458434290353,
              "train_r2": 0.9224877928009237
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3288.4089732302464,
              "r2": 0.86031849309954,
              "train_rmse": 1978.0060998848874,
              "train_r2": 0.9321170171935345
            },
            {
              "k": 4,
              "added": "wheelbase",
              "rmse": 3251.9638998387995,
              "r2": 0.8633974853802452,
              "train_rmse": 1920.8584386716063,
              "train_r2": 0.935982842919704
            },
            {
              "k": 5,
              "added": "carbody",
              "rmse": 3220.0091408610815,
              "r2": 0.8660688889876365,
              "train_rmse": 1916.0327542563177,
              "train_r2": 0.9363040936063475
            },
            {
              "k": 6,
              "added": "peakrpm",
              "rmse": 3204.4560774849056,
              "r2": 0.867359573760126,
              "train_rmse": 1913.3037893958165,
              "train_r2": 0.9364854058548756
            },
            {
              "k": 7,
              "added": "aspiration",
              "rmse": 3187.2312821995715,
              "r2": 0.8687816957615567,
              "train_rmse": 1788.9268941086602,
              "train_r2": 0.9444747081037638
            },
            {
              "k": 8,
              "added": "enginelocation",
              "rmse": 3176.532381800561,
              "r2": 0.8696611645865895,
              "train_rmse": 1788.9427246640498,
              "train_r2": 0.9444737253916128
            },
            {
              "k": 9,
              "added": "doornumber",
              "rmse": 3176.524404369744,
              "r2": 0.869661819242429,
              "train_rmse": 1788.9429334136476,
              "train_r2": 0.9444737124330222
            },
            {
              "k": 10,
              "added": "fueltype",
              "rmse": 3176.5227315937295,
              "r2": 0.8696619565160636,
              "train_rmse": 1788.9428550274529,
              "train_r2": 0.9444737172990179
            },
            {
              "k": 11,
              "added": "carheight",
              "rmse": 3176.5227315937295,
              "r2": 0.8696619565160636,
              "train_rmse": 1788.9428550274529,
              "train_r2": 0.9444737172990179
            },
            {
              "k": 12,
              "added": "cylindernumber",
              "rmse": 3176.5227315937295,
              "r2": 0.8696619565160636,
              "train_rmse": 1788.9428550274529,
              "train_r2": 0.9444737172990179
            },
            {
              "k": 13,
              "added": "boreratio",
              "rmse": 3176.5227315937295,
              "r2": 0.8696619565160636,
              "train_rmse": 1788.9428550274529,
              "train_r2": 0.9444737172990179
            },
            {
              "k": 14,
              "added": "stroke",
              "rmse": 3176.5227315937295,
              "r2": 0.8696619565160636,
              "train_rmse": 1788.9428550274529,
              "train_r2": 0.9444737172990179
            },
            {
              "k": 15,
              "added": "compressionratio",
              "rmse": 3176.5298618108054,
              "r2": 0.8696613713859292,
              "train_rmse": 1788.9427583892718,
              "train_r2": 0.9444737232980456
            },
            {
              "k": 16,
              "added": "symboling",
              "rmse": 3176.561742137861,
              "r2": 0.8696587551605888,
              "train_rmse": 1788.9423822250385,
              "train_r2": 0.9444737466492645
            },
            {
              "k": 17,
              "added": "curbweight",
              "rmse": 3226.8934169623044,
              "r2": 0.8654955959753463,
              "train_rmse": 1724.2658714546758,
              "train_r2": 0.9484161053857025
            },
            {
              "k": 18,
              "added": "carlength",
              "rmse": 3239.771660145622,
              "r2": 0.8644198635673577,
              "train_rmse": 1724.4277802920174,
              "train_r2": 0.9484064174591911
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 3257.398463045163,
              "r2": 0.8629405336195761,
              "train_rmse": 1724.8665588410101,
              "train_r2": 0.9483801582702948
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 3277.6553151213593,
              "r2": 0.861230564037768,
              "train_rmse": 1727.3879801230626,
              "train_r2": 0.9482291315165647
            },
            {
              "k": 21,
              "added": "drivewheel",
              "rmse": 3334.0518193097014,
              "r2": 0.8564140475073875,
              "train_rmse": 1714.6032666529104,
              "train_r2": 0.9489926269163184
            },
            {
              "k": 22,
              "added": "horsepower",
              "rmse": 3354.157541040026,
              "r2": 0.854677059623155,
              "train_rmse": 1690.677855965948,
              "train_r2": 0.9504061992486391
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 3397.1698317530218,
              "r2": 0.8509260428829495,
              "train_rmse": 1676.4655677434982,
              "train_r2": 0.951236492075446
            },
            {
              "k": 24,
              "added": "carwidth",
              "rmse": 3480.049309842821,
              "r2": 0.8435635119365987,
              "train_rmse": 1665.4384518502736,
              "train_r2": 0.9518758757977959
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "alpha": 100.0
          },
          "converged": true,
          "test": {
            "mse": 11405953.869778834,
            "rmse": 3377.270180157169,
            "mae": 2282.7646626143387,
            "r2": 0.8526673931490922,
            "adj_r2": 0.6316684828727306,
            "mape": 16.80034896897544,
            "max_error": 11505.096261257226
          },
          "train": {
            "mse": 1917760.0248745417,
            "rmse": 1384.832128770322,
            "mae": 1036.7611066908712,
            "r2": 0.9680633613648533,
            "adj_r2": 0.9599951579201846,
            "mape": 8.47334448819201,
            "max_error": 4776.768619599396
          },
          "cv_rmse": 2311.078195274234,
          "predictions": [
            6264.97,
            18127.69,
            15543.9,
            914.37,
            10452.87,
            13909.66,
            5588.54,
            6913.97,
            18001.72,
            7133.8,
            22235.33,
            39966.31,
            11971.07,
            12787.38,
            6285.47,
            13515.51,
            11224.44,
            18787.64,
            9641.37,
            6297.31,
            9815.97,
            13511.36,
            11442.03,
            13893.94,
            19381.82,
            6098.4,
            7537.15,
            13746.6,
            7397.51,
            6647.88,
            9589.03,
            10782.53,
            28488.97,
            11457.54,
            6831.2,
            29809.9,
            12174.62,
            15815.33,
            6128.35,
            37269.21,
            6134.66
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 429.9823
            },
            {
              "name": "brand_bmw",
              "value": 1528.8458
            },
            {
              "name": "brand_buick",
              "value": 1348.2989
            },
            {
              "name": "brand_chevrolet",
              "value": 0.0
            },
            {
              "name": "brand_dodge",
              "value": -0.0
            },
            {
              "name": "brand_honda",
              "value": 54.0926
            },
            {
              "name": "brand_isuzu",
              "value": -25.7285
            },
            {
              "name": "brand_jaguar",
              "value": 541.8281
            },
            {
              "name": "brand_mazda",
              "value": 0.0
            },
            {
              "name": "brand_mercury",
              "value": -18.912
            },
            {
              "name": "brand_mitsubishi",
              "value": -203.9552
            },
            {
              "name": "brand_nissan",
              "value": -0.0
            },
            {
              "name": "brand_peugeot",
              "value": -358.7923
            },
            {
              "name": "brand_plymouth",
              "value": -94.3955
            },
            {
              "name": "brand_porsche",
              "value": 1588.8446
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 189.4319
            },
            {
              "name": "brand_subaru",
              "value": -0.0
            },
            {
              "name": "brand_toyota",
              "value": -0.0
            },
            {
              "name": "brand_volkswagen",
              "value": -0.0
            },
            {
              "name": "brand_volvo",
              "value": 300.1985
            },
            {
              "name": "fueltype_diesel",
              "value": 0.0
            },
            {
              "name": "fueltype_gas",
              "value": -0.0
            },
            {
              "name": "aspiration_std",
              "value": -88.6832
            },
            {
              "name": "aspiration_turbo",
              "value": 0.0
            },
            {
              "name": "doornumber_four",
              "value": 33.8174
            },
            {
              "name": "doornumber_two",
              "value": -0.0
            },
            {
              "name": "carbody_convertible",
              "value": 505.403
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": -44.7852
            },
            {
              "name": "carbody_sedan",
              "value": 68.6845
            },
            {
              "name": "carbody_wagon",
              "value": -183.9297
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -241.2912
            },
            {
              "name": "drivewheel_rwd",
              "value": 91.0748
            },
            {
              "name": "enginelocation_front",
              "value": -136.1904
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": 44.0323
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -12.6481
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": -0.0
            },
            {
              "name": "enginetype_ohcv",
              "value": -213.2757
            },
            {
              "name": "enginetype_rotor",
              "value": 330.0674
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -8.6392
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 49.4543
            },
            {
              "name": "fuelsystem_idi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spdi",
              "value": -40.7551
            },
            {
              "name": "fuelsystem_spfi",
              "value": -0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 474.712
            },
            {
              "name": "carlength",
              "value": 0.0
            },
            {
              "name": "carwidth",
              "value": 989.4144
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 1186.4307
            },
            {
              "name": "cylindernumber",
              "value": 0.0
            },
            {
              "name": "enginesize",
              "value": 2082.0259
            },
            {
              "name": "boreratio",
              "value": -220.8853
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 1424.4637
            },
            {
              "name": "peakrpm",
              "value": 66.5712
            },
            {
              "name": "citympg",
              "value": -0.0
            },
            {
              "name": "highwaympg",
              "value": -0.0
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4124.2980757972455,
              "r2": 0.7802811316801327,
              "train_rmse": 3628.724700840882,
              "train_r2": 0.7807179995099844
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3342.2198254268114,
              "r2": 0.855709650802531,
              "train_rmse": 2076.6742532145868,
              "train_r2": 0.928182265746522
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3182.346488300908,
              "r2": 0.8691836014484803,
              "train_rmse": 2001.2117894411692,
              "train_r2": 0.9333068779699237
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3087.9887412172875,
              "r2": 0.8768261038769504,
              "train_rmse": 1984.786819066799,
              "train_r2": 0.9343971545425449
            },
            {
              "k": 5,
              "added": "wheelbase",
              "rmse": 3038.804894188133,
              "r2": 0.8807185535847772,
              "train_rmse": 1915.8534871039074,
              "train_r2": 0.9388749073801976
            },
            {
              "k": 6,
              "added": "fueltype",
              "rmse": 3020.730364105557,
              "r2": 0.8821332836861095,
              "train_rmse": 1908.031677761283,
              "train_r2": 0.9393729964480666
            },
            {
              "k": 7,
              "added": "cylindernumber",
              "rmse": 3019.8513098810445,
              "r2": 0.882201873825984,
              "train_rmse": 1908.2293983533996,
              "train_r2": 0.9393604307991101
            },
            {
              "k": 8,
              "added": "enginelocation",
              "rmse": 3019.2390413989738,
              "r2": 0.882249635626815,
              "train_rmse": 1908.222604676312,
              "train_r2": 0.9393608625762528
            },
            {
              "k": 9,
              "added": "doornumber",
              "rmse": 3019.2296450208482,
              "r2": 0.8822503685434282,
              "train_rmse": 1908.224246235717,
              "train_r2": 0.9393607582458786
            },
            {
              "k": 10,
              "added": "compressionratio",
              "rmse": 3019.234910275961,
              "r2": 0.8822499578543038,
              "train_rmse": 1908.2236512842758,
              "train_r2": 0.9393607960584143
            },
            {
              "k": 11,
              "added": "boreratio",
              "rmse": 3020.699090207257,
              "r2": 0.8821357242433081,
              "train_rmse": 1907.8248088328426,
              "train_r2": 0.9393861421033634
            },
            {
              "k": 12,
              "added": "stroke",
              "rmse": 3039.761708824878,
              "r2": 0.8806434265492287,
              "train_rmse": 1903.4149641659567,
              "train_r2": 0.9396660302502264
            },
            {
              "k": 13,
              "added": "enginetype",
              "rmse": 3010.356225506412,
              "r2": 0.88294147629063,
              "train_rmse": 1693.8836033776904,
              "train_r2": 0.9522182478928525
            },
            {
              "k": 14,
              "added": "carheight",
              "rmse": 3010.356225506412,
              "r2": 0.88294147629063,
              "train_rmse": 1693.8836033776904,
              "train_r2": 0.9522182478928525
            },
            {
              "k": 15,
              "added": "symboling",
              "rmse": 3011.642526412215,
              "r2": 0.8828414185944632,
              "train_rmse": 1693.8866832056415,
              "train_r2": 0.9522180741386357
            },
            {
              "k": 16,
              "added": "carlength",
              "rmse": 3017.792965977456,
              "r2": 0.8823624025381662,
              "train_rmse": 1697.9994702644617,
              "train_r2": 0.9519857617159332
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 3084.9669928583876,
              "r2": 0.8770670493216517,
              "train_rmse": 1496.7445446988409,
              "train_r2": 0.9626930014357377
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 3096.7649811876336,
              "r2": 0.8761249745023351,
              "train_rmse": 1497.2673785456927,
              "train_r2": 0.9626669331685894
            },
            {
              "k": 19,
              "added": "citympg",
              "rmse": 3113.269570789224,
              "r2": 0.8748010414984354,
              "train_rmse": 1495.7677261601132,
              "train_r2": 0.9627416807863289
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3147.9779772868246,
              "r2": 0.8719939096457976,
              "train_rmse": 1488.2114123327356,
              "train_r2": 0.963117172806406
            },
            {
              "k": 21,
              "added": "horsepower",
              "rmse": 3225.833766834091,
              "r2": 0.8655839188226702,
              "train_rmse": 1471.64442053625,
              "train_r2": 0.9639337723972492
            },
            {
              "k": 22,
              "added": "drivewheel",
              "rmse": 3276.252761595629,
              "r2": 0.8613493013058519,
              "train_rmse": 1428.0172731936157,
              "train_r2": 0.9660404549112889
            },
            {
              "k": 23,
              "added": "curbweight",
              "rmse": 3365.666194793718,
              "r2": 0.853678096013428,
              "train_rmse": 1404.1466463631534,
              "train_r2": 0.9671662961484367
            },
            {
              "k": 24,
              "added": "carwidth",
              "rmse": 3477.814277785381,
              "r2": 0.8437643874172692,
              "train_rmse": 1384.9029042097175,
              "train_r2": 0.9680600968718576
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "alpha": 31.6228
          },
          "converged": true,
          "test": {
            "mse": 12383095.612619696,
            "rmse": 3518.9622920144648,
            "mae": 2146.9783475536624,
            "r2": 0.840045490423619,
            "adj_r2": 0.6001137260590474,
            "mape": 15.125916324991396,
            "max_error": 12225.154902862036
          },
          "train": {
            "mse": 1874978.281706379,
            "rmse": 1369.2984633403994,
            "mae": 1043.9225975889992,
            "r2": 0.9687659861288805,
            "adj_r2": 0.9633730628705578,
            "mape": 8.504825123063638,
            "max_error": 4831.585924210056
          },
          "cv_rmse": 1938.5595194819477,
          "predictions": [
            6296.75,
            16464.53,
            14670.31,
            818.68,
            10382.22,
            11650.31,
            5819.67,
            6630.97,
            17067.57,
            7473.14,
            21794.49,
            39868.19,
            13024.41,
            12196.58,
            6761.22,
            11997.63,
            10898.69,
            18996.09,
            9512.01,
            6420.38,
            10227.84,
            13873.11,
            11262.21,
            12373.24,
            18243.13,
            5629.94,
            7177.28,
            14193.25,
            7160.48,
            6481.93,
            9322.02,
            10887.1,
            30431.83,
            10495.64,
            7061.69,
            29089.85,
            12588.68,
            15919.37,
            5774.42,
            35520.01,
            6376.15
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 139.9072
            },
            {
              "name": "brand_audi",
              "value": 257.864
            },
            {
              "name": "brand_bmw",
              "value": 1519.8959
            },
            {
              "name": "brand_buick",
              "value": 1466.5501
            },
            {
              "name": "brand_chevrolet",
              "value": -0.0
            },
            {
              "name": "brand_dodge",
              "value": -151.6066
            },
            {
              "name": "brand_honda",
              "value": 0.0
            },
            {
              "name": "brand_isuzu",
              "value": -0.0
            },
            {
              "name": "brand_jaguar",
              "value": 797.1011
            },
            {
              "name": "brand_mazda",
              "value": 0.0
            },
            {
              "name": "brand_mercury",
              "value": -0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -350.3081
            },
            {
              "name": "brand_nissan",
              "value": -5.2092
            },
            {
              "name": "brand_peugeot",
              "value": -321.516
            },
            {
              "name": "brand_plymouth",
              "value": -191.3974
            },
            {
              "name": "brand_porsche",
              "value": 2095.7514
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 228.7603
            },
            {
              "name": "brand_subaru",
              "value": 0.0
            },
            {
              "name": "brand_toyota",
              "value": -93.8349
            },
            {
              "name": "brand_volkswagen",
              "value": -59.3956
            },
            {
              "name": "brand_volvo",
              "value": 370.9235
            },
            {
              "name": "fueltype_diesel",
              "value": -0.0
            },
            {
              "name": "fueltype_gas",
              "value": 0.0
            },
            {
              "name": "aspiration_std",
              "value": -620.2222
            },
            {
              "name": "aspiration_turbo",
              "value": 0.0
            },
            {
              "name": "doornumber_four",
              "value": 227.7334
            },
            {
              "name": "doornumber_two",
              "value": -0.0
            },
            {
              "name": "carbody_convertible",
              "value": 678.1747
            },
            {
              "name": "carbody_hardtop",
              "value": -120.5817
            },
            {
              "name": "carbody_hatchback",
              "value": -0.0
            },
            {
              "name": "carbody_sedan",
              "value": 55.6411
            },
            {
              "name": "carbody_wagon",
              "value": -229.4419
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -225.392
            },
            {
              "name": "drivewheel_rwd",
              "value": 69.9597
            },
            {
              "name": "enginelocation_front",
              "value": -166.7072
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": 0.0
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -11.3855
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": 47.7973
            },
            {
              "name": "enginetype_ohcv",
              "value": -168.1745
            },
            {
              "name": "enginetype_rotor",
              "value": 576.8877
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -5.3639
            },
            {
              "name": "fuelsystem_idi",
              "value": -0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": -96.5051
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spdi",
              "value": -109.0215
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 201.8456
            },
            {
              "name": "wheelbase",
              "value": 649.9155
            },
            {
              "name": "carlength",
              "value": -0.0
            },
            {
              "name": "carwidth",
              "value": 1297.41
            },
            {
              "name": "carheight",
              "value": -0.1775
            },
            {
              "name": "curbweight",
              "value": 1200.4235
            },
            {
              "name": "cylindernumber",
              "value": 109.9634
            },
            {
              "name": "enginesize",
              "value": 2210.2625
            },
            {
              "name": "boreratio",
              "value": -549.9643
            },
            {
              "name": "stroke",
              "value": -13.1821
            },
            {
              "name": "compressionratio",
              "value": -103.8599
            },
            {
              "name": "horsepower",
              "value": 549.9604
            },
            {
              "name": "peakrpm",
              "value": 369.2216
            },
            {
              "name": "citympg",
              "value": 0.0
            },
            {
              "name": "highwaympg",
              "value": 0.0
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4108.7137120364305,
              "r2": 0.7819384848997253,
              "train_rmse": 3813.641503059021,
              "train_r2": 0.757723501815739
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3224.2121123913034,
              "r2": 0.8657190290990566,
              "train_rmse": 2203.219716574403,
              "train_r2": 0.9191374977712169
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3039.587021868051,
              "r2": 0.8806571443596972,
              "train_rmse": 2116.3872377809557,
              "train_r2": 0.9253857418730939
            },
            {
              "k": 4,
              "added": "fueltype",
              "rmse": 2956.674712273512,
              "r2": 0.8870790934248308,
              "train_rmse": 2097.057062426589,
              "train_r2": 0.9267425067995084
            },
            {
              "k": 5,
              "added": "enginelocation",
              "rmse": 2892.7810894329,
              "r2": 0.8919067930402583,
              "train_rmse": 2097.055362155546,
              "train_r2": 0.9267426255922167
            },
            {
              "k": 6,
              "added": "compressionratio",
              "rmse": 2880.071742520325,
              "r2": 0.8928545150850742,
              "train_rmse": 2087.2953111652027,
              "train_r2": 0.9274229432098812
            },
            {
              "k": 7,
              "added": "doornumber",
              "rmse": 2876.361471055619,
              "r2": 0.8931303990246096,
              "train_rmse": 2085.196834305569,
              "train_r2": 0.9275688015508906
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 2883.339980723339,
              "r2": 0.8926112047201054,
              "train_rmse": 2086.118631715566,
              "train_r2": 0.9275047484622176
            },
            {
              "k": 9,
              "added": "enginetype",
              "rmse": 2874.4360939591443,
              "r2": 0.8932734237570099,
              "train_rmse": 1874.3050404534747,
              "train_r2": 0.9414789508439462
            },
            {
              "k": 10,
              "added": "symboling",
              "rmse": 2874.343204674933,
              "r2": 0.8932803215239212,
              "train_rmse": 1874.3102288338425,
              "train_r2": 0.9414786268519851
            },
            {
              "k": 11,
              "added": "cylindernumber",
              "rmse": 2875.1710588998108,
              "r2": 0.8932188389150334,
              "train_rmse": 1874.3125981598062,
              "train_r2": 0.9414784788975064
            },
            {
              "k": 12,
              "added": "carheight",
              "rmse": 2878.675823164209,
              "r2": 0.8929583529221738,
              "train_rmse": 1869.7089561835487,
              "train_r2": 0.9417656041822591
            },
            {
              "k": 13,
              "added": "carbody",
              "rmse": 2879.720969929505,
              "r2": 0.8928806126367897,
              "train_rmse": 1798.9101247932063,
              "train_r2": 0.9460923388868809
            },
            {
              "k": 14,
              "added": "stroke",
              "rmse": 2924.5646773451103,
              "r2": 0.8895184590390198,
              "train_rmse": 1798.2140047578848,
              "train_r2": 0.9461340518571152
            },
            {
              "k": 15,
              "added": "carlength",
              "rmse": 2963.0130310802415,
              "r2": 0.8865944301183242,
              "train_rmse": 1765.5140363112173,
              "train_r2": 0.9480753106915444
            },
            {
              "k": 16,
              "added": "wheelbase",
              "rmse": 3019.7555344810107,
              "r2": 0.8822093457062797,
              "train_rmse": 1712.2574741838816,
              "train_r2": 0.951160669880843
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 3114.0879235563543,
              "r2": 0.8747352133536552,
              "train_rmse": 1486.0840081546514,
              "train_r2": 0.9632109749464004
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 3139.810191758671,
              "r2": 0.872657300515513,
              "train_rmse": 1487.3294427892215,
              "train_r2": 0.9631492859367826
            },
            {
              "k": 19,
              "added": "citympg",
              "rmse": 3154.586979418966,
              "r2": 0.8714558623106687,
              "train_rmse": 1485.953563789491,
              "train_r2": 0.9632174331417294
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3201.9097744311134,
              "r2": 0.8675702856730478,
              "train_rmse": 1461.5073380491722,
              "train_r2": 0.964417737624155
            },
            {
              "k": 21,
              "added": "horsepower",
              "rmse": 3214.7552048644525,
              "r2": 0.8665055904910681,
              "train_rmse": 1448.4175117388356,
              "train_r2": 0.9650522603985044
            },
            {
              "k": 22,
              "added": "drivewheel",
              "rmse": 3258.6893985417455,
              "r2": 0.8628318763627308,
              "train_rmse": 1436.9739709008174,
              "train_r2": 0.9656023035054508
            },
            {
              "k": 23,
              "added": "curbweight",
              "rmse": 3461.09453342685,
              "r2": 0.8452629955165762,
              "train_rmse": 1394.7113601744607,
              "train_r2": 0.9675958798416741
            },
            {
              "k": 24,
              "added": "carwidth",
              "rmse": 3615.1212485459923,
              "r2": 0.8311842362284764,
              "train_rmse": 1369.4607541778396,
              "train_r2": 0.9687585819072372
            }
          ]
        }
      }
    },
    {
      "key": "elastic",
      "name": "ElasticNet 回歸",
      "en": "ElasticNet (L1 + L2)",
      "module": "sklearn.linear_model.ElasticNet",
      "desc": "L1 與 L2 混合：l1_ratio=1 等於 Lasso，越接近 0 越像 Ridge。",
      "grid": {
        "alpha": [
          0.001,
          0.0032,
          0.01,
          0.0316,
          0.1,
          0.3162,
          1.0,
          3.1623,
          10.0,
          31.6228,
          100.0,
          316.2278,
          1000.0,
          3162.2777,
          10000.0
        ],
        "l1_ratio": [
          0.1,
          0.3,
          0.5,
          0.7,
          0.9,
          0.99
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "alpha": 31.6228,
            "l1_ratio": 0.99
          },
          "converged": true,
          "test": {
            "mse": 23836947.2814183,
            "rmse": 4882.309625722062,
            "mae": 2822.875117264333,
            "r2": 0.6920941797209711,
            "adj_r2": 0.23023544930242767,
            "mape": 19.329968810474803,
            "max_error": 22041.415955661287
          },
          "train": {
            "mse": 979371.0257844866,
            "rmse": 989.6317627200971,
            "mae": 736.7494780971101,
            "r2": 0.9687231295886805,
            "adj_r2": 0.9186801369305692,
            "mape": 6.503086800991708,
            "max_error": 2574.5789065071185
          },
          "cv_rmse": 2369.5494045469773,
          "predictions": [
            6848.08,
            15970.29,
            16421.96,
            930.46,
            9706.02,
            12932.71,
            6534.96,
            7582.22,
            16688.22,
            8624.76,
            14720.02,
            21988.84,
            11405.67,
            12140.38,
            6539.87,
            12836.96,
            11543.88,
            19383.38,
            10666.21,
            6758.69,
            12480.29,
            13394.64,
            11864.0,
            13014.35,
            16888.35,
            6056.84,
            7567.43,
            14082.86,
            7776.11,
            7148.91,
            9344.04,
            10582.53,
            14583.99,
            11059.96,
            7183.66,
            19273.58,
            8550.19,
            16504.83,
            6982.79,
            32816.41,
            6561.59
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 683.3203
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 1193.0296
            },
            {
              "name": "brand_chevrolet",
              "value": -13.6837
            },
            {
              "name": "brand_dodge",
              "value": -0.0
            },
            {
              "name": "brand_honda",
              "value": 68.124
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 0.0
            },
            {
              "name": "brand_mazda",
              "value": -91.7857
            },
            {
              "name": "brand_mercury",
              "value": -50.6215
            },
            {
              "name": "brand_mitsubishi",
              "value": -125.0525
            },
            {
              "name": "brand_nissan",
              "value": -78.8571
            },
            {
              "name": "brand_peugeot",
              "value": -237.9273
            },
            {
              "name": "brand_plymouth",
              "value": -0.0
            },
            {
              "name": "brand_porsche",
              "value": 0.0
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 371.1061
            },
            {
              "name": "brand_subaru",
              "value": -139.8363
            },
            {
              "name": "brand_toyota",
              "value": -75.5988
            },
            {
              "name": "brand_volkswagen",
              "value": -248.4045
            },
            {
              "name": "brand_volvo",
              "value": 129.9923
            },
            {
              "name": "fueltype_diesel",
              "value": 8.0006
            },
            {
              "name": "fueltype_gas",
              "value": -7.7854
            },
            {
              "name": "aspiration_std",
              "value": -302.6794
            },
            {
              "name": "aspiration_turbo",
              "value": 302.6784
            },
            {
              "name": "doornumber_four",
              "value": -4.3386
            },
            {
              "name": "doornumber_two",
              "value": 4.3633
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 19.9596
            },
            {
              "name": "carbody_sedan",
              "value": 0.0
            },
            {
              "name": "carbody_wagon",
              "value": -149.2052
            },
            {
              "name": "drivewheel_4wd",
              "value": -0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -184.4998
            },
            {
              "name": "drivewheel_rwd",
              "value": 268.187
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": -33.2881
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -238.2917
            },
            {
              "name": "enginetype_ohc",
              "value": 95.7365
            },
            {
              "name": "enginetype_ohcf",
              "value": -139.7258
            },
            {
              "name": "enginetype_ohcv",
              "value": 155.8933
            },
            {
              "name": "enginetype_rotor",
              "value": 123.616
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 68.1332
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -400.0437
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 123.6386
            },
            {
              "name": "fuelsystem_idi",
              "value": 7.7031
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 127.6868
            },
            {
              "name": "fuelsystem_spdi",
              "value": 82.4805
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 44.9738
            },
            {
              "name": "wheelbase",
              "value": 384.8061
            },
            {
              "name": "carlength",
              "value": 460.0347
            },
            {
              "name": "carwidth",
              "value": 790.0238
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 529.5023
            },
            {
              "name": "cylindernumber",
              "value": 574.8196
            },
            {
              "name": "enginesize",
              "value": 470.3838
            },
            {
              "name": "boreratio",
              "value": -16.5177
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 357.7854
            },
            {
              "name": "peakrpm",
              "value": 80.1554
            },
            {
              "name": "citympg",
              "value": -191.8851
            },
            {
              "name": "highwaympg",
              "value": -189.7297
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 5139.769590847305,
              "r2": 0.6587642191695484,
              "train_rmse": 3407.5701431608336,
              "train_r2": 0.6291778668060962
            },
            {
              "k": 2,
              "added": "horsepower",
              "rmse": 4684.165704888116,
              "r2": 0.716579171964187,
              "train_rmse": 2966.2824676237815,
              "train_r2": 0.7190034104439572
            },
            {
              "k": 3,
              "added": "drivewheel",
              "rmse": 4605.258304451082,
              "r2": 0.7260475106585822,
              "train_rmse": 2874.226590528657,
              "train_r2": 0.736173725391428
            },
            {
              "k": 4,
              "added": "brand",
              "rmse": 4327.000256697315,
              "r2": 0.7581527773791321,
              "train_rmse": 1442.0532656677385,
              "train_r2": 0.9335892103825585
            },
            {
              "k": 5,
              "added": "cylindernumber",
              "rmse": 4252.8785807032855,
              "r2": 0.7663675140815307,
              "train_rmse": 1484.5018079509618,
              "train_r2": 0.9296219060059125
            },
            {
              "k": 6,
              "added": "carbody",
              "rmse": 4222.006325048827,
              "r2": 0.7697471462350035,
              "train_rmse": 1480.81052931832,
              "train_r2": 0.9299714672790693
            },
            {
              "k": 7,
              "added": "boreratio",
              "rmse": 4213.81435100815,
              "r2": 0.7706398002628736,
              "train_rmse": 1478.8440077572293,
              "train_r2": 0.9301573400498829
            },
            {
              "k": 8,
              "added": "peakrpm",
              "rmse": 4207.353463775491,
              "r2": 0.7713426002507322,
              "train_rmse": 1476.6255426818439,
              "train_r2": 0.9303667296582588
            },
            {
              "k": 9,
              "added": "enginelocation",
              "rmse": 4207.353463775491,
              "r2": 0.7713426002507322,
              "train_rmse": 1476.625542681844,
              "train_r2": 0.9303667296582587
            },
            {
              "k": 10,
              "added": "compressionratio",
              "rmse": 4209.390193302233,
              "r2": 0.771121166038131,
              "train_rmse": 1428.7775794022757,
              "train_r2": 0.9348063506297953
            },
            {
              "k": 11,
              "added": "symboling",
              "rmse": 4212.171363427006,
              "r2": 0.7708186228038149,
              "train_rmse": 1427.1171801858259,
              "train_r2": 0.9349577871977462
            },
            {
              "k": 12,
              "added": "fueltype",
              "rmse": 4219.058987058824,
              "r2": 0.7700685081931451,
              "train_rmse": 1403.020774496151,
              "train_r2": 0.937135677049817
            },
            {
              "k": 13,
              "added": "stroke",
              "rmse": 4222.983585331414,
              "r2": 0.7696405414628884,
              "train_rmse": 1402.488985960861,
              "train_r2": 0.9371833230878891
            },
            {
              "k": 14,
              "added": "carheight",
              "rmse": 4240.273947488425,
              "r2": 0.7677503364580169,
              "train_rmse": 1390.3776041728208,
              "train_r2": 0.9382635622670811
            },
            {
              "k": 15,
              "added": "doornumber",
              "rmse": 4240.275014076352,
              "r2": 0.7677502196190007,
              "train_rmse": 1390.3776755971915,
              "train_r2": 0.9382635559242195
            },
            {
              "k": 16,
              "added": "curbweight",
              "rmse": 4300.494405677271,
              "r2": 0.7611066632689956,
              "train_rmse": 1272.175163921433,
              "train_r2": 0.9483143639864601
            },
            {
              "k": 17,
              "added": "enginetype",
              "rmse": 4304.004237759809,
              "r2": 0.7607165603748989,
              "train_rmse": 1264.3614032759788,
              "train_r2": 0.9489473254509171
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 4342.863545679941,
              "r2": 0.7563762464482611,
              "train_rmse": 1268.9219956177271,
              "train_r2": 0.9485783639349845
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 4406.798734587618,
              "r2": 0.7491502373254638,
              "train_rmse": 1274.2936686326213,
              "train_r2": 0.9481420804260259
            },
            {
              "k": 20,
              "added": "carlength",
              "rmse": 4479.591917978271,
              "r2": 0.7407945269910061,
              "train_rmse": 1237.8755356539011,
              "train_r2": 0.9510638274077138
            },
            {
              "k": 21,
              "added": "carwidth",
              "rmse": 4542.167231313266,
              "r2": 0.7335022774126999,
              "train_rmse": 1113.1638390386493,
              "train_r2": 0.9604274333682619
            },
            {
              "k": 22,
              "added": "wheelbase",
              "rmse": 4591.495505165605,
              "r2": 0.7276824761835224,
              "train_rmse": 1123.8987326454019,
              "train_r2": 0.9596605100981123
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 4720.917477859176,
              "r2": 0.7121143083378947,
              "train_rmse": 1079.7747046972272,
              "train_r2": 0.9627657733727548
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 4882.49108821741,
              "r2": 0.69207129121078,
              "train_rmse": 989.6401704966648,
              "train_r2": 0.968722598138367
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "alpha": 31.6228,
            "l1_ratio": 0.99
          },
          "converged": true,
          "test": {
            "mse": 14066427.189862007,
            "rmse": 3750.523588762242,
            "mae": 2402.752534893635,
            "r2": 0.8183016159260477,
            "adj_r2": 0.5457540398151192,
            "mape": 18.936709292186073,
            "max_error": 16288.96003529878
          },
          "train": {
            "mse": 1840442.201739587,
            "rmse": 1356.6289845567899,
            "mae": 966.132860575353,
            "r2": 0.9680678730502105,
            "adj_r2": 0.954133854017575,
            "mape": 8.109249208552333,
            "max_error": 4604.916044520614
          },
          "cv_rmse": 3123.3163989727173,
          "predictions": [
            6034.16,
            18696.23,
            15997.84,
            -394.8,
            9879.23,
            15097.95,
            5125.05,
            7474.01,
            17632.08,
            7880.8,
            19975.05,
            28092.8,
            11221.93,
            13236.55,
            5000.82,
            13433.18,
            12275.07,
            19111.3,
            10561.77,
            6342.08,
            10246.69,
            13532.87,
            12248.44,
            13661.39,
            19215.84,
            5598.67,
            7623.32,
            14229.24,
            7562.69,
            6965.07,
            9336.48,
            10675.96,
            19375.0,
            12031.25,
            7205.89,
            25026.04,
            8465.77,
            17289.53,
            6206.12,
            35963.08,
            4779.6
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.23
            },
            {
              "name": "brand_audi",
              "value": 418.0862
            },
            {
              "name": "brand_bmw",
              "value": 561.7865
            },
            {
              "name": "brand_buick",
              "value": 1134.94
            },
            {
              "name": "brand_chevrolet",
              "value": 0.8644
            },
            {
              "name": "brand_dodge",
              "value": -27.0231
            },
            {
              "name": "brand_honda",
              "value": 136.036
            },
            {
              "name": "brand_isuzu",
              "value": -229.04
            },
            {
              "name": "brand_jaguar",
              "value": 784.4404
            },
            {
              "name": "brand_mazda",
              "value": -216.2481
            },
            {
              "name": "brand_mercury",
              "value": -60.5097
            },
            {
              "name": "brand_mitsubishi",
              "value": -249.8751
            },
            {
              "name": "brand_nissan",
              "value": -121.491
            },
            {
              "name": "brand_peugeot",
              "value": -380.7387
            },
            {
              "name": "brand_plymouth",
              "value": -200.9896
            },
            {
              "name": "brand_porsche",
              "value": 479.0705
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 215.9985
            },
            {
              "name": "brand_subaru",
              "value": -251.9365
            },
            {
              "name": "brand_toyota",
              "value": -163.8017
            },
            {
              "name": "brand_volkswagen",
              "value": -317.9331
            },
            {
              "name": "brand_volvo",
              "value": 48.6469
            },
            {
              "name": "fueltype_diesel",
              "value": 1.7314
            },
            {
              "name": "fueltype_gas",
              "value": -1.6621
            },
            {
              "name": "aspiration_std",
              "value": -135.9398
            },
            {
              "name": "aspiration_turbo",
              "value": 135.9322
            },
            {
              "name": "doornumber_four",
              "value": 41.7124
            },
            {
              "name": "doornumber_two",
              "value": -41.664
            },
            {
              "name": "carbody_convertible",
              "value": 29.4904
            },
            {
              "name": "carbody_hardtop",
              "value": 259.1069
            },
            {
              "name": "carbody_hatchback",
              "value": -53.5582
            },
            {
              "name": "carbody_sedan",
              "value": 58.496
            },
            {
              "name": "carbody_wagon",
              "value": -195.482
            },
            {
              "name": "drivewheel_4wd",
              "value": -6.1603
            },
            {
              "name": "drivewheel_fwd",
              "value": -252.4863
            },
            {
              "name": "drivewheel_rwd",
              "value": 315.3027
            },
            {
              "name": "enginelocation_front",
              "value": -479.0456
            },
            {
              "name": "enginelocation_rear",
              "value": 479.1053
            },
            {
              "name": "enginetype_dohc",
              "value": 199.8781
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -380.9468
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": -17.3568
            },
            {
              "name": "enginetype_ohcv",
              "value": 159.2424
            },
            {
              "name": "enginetype_rotor",
              "value": 122.696
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 22.8618
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -311.0719
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 122.7454
            },
            {
              "name": "fuelsystem_idi",
              "value": 1.4904
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 171.6075
            },
            {
              "name": "fuelsystem_spdi",
              "value": -5.396
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 571.0424
            },
            {
              "name": "carlength",
              "value": 556.2609
            },
            {
              "name": "carwidth",
              "value": 749.5494
            },
            {
              "name": "carheight",
              "value": -0.0
            },
            {
              "name": "curbweight",
              "value": 742.2742
            },
            {
              "name": "cylindernumber",
              "value": 736.3422
            },
            {
              "name": "enginesize",
              "value": 1023.6879
            },
            {
              "name": "boreratio",
              "value": 0.0
            },
            {
              "name": "stroke",
              "value": 97.6613
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 614.0397
            },
            {
              "name": "peakrpm",
              "value": -104.0029
            },
            {
              "name": "citympg",
              "value": -175.6448
            },
            {
              "name": "highwaympg",
              "value": -180.5625
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4922.666028254833,
              "r2": 0.6869829402697397,
              "train_rmse": 3694.566559484139,
              "train_r2": 0.763172214520793
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3966.8462233733926,
              "r2": 0.7967371583828711,
              "train_rmse": 2091.0842285522044,
              "train_r2": 0.9241337326754263
            },
            {
              "k": 3,
              "added": "horsepower",
              "rmse": 3575.1857664234285,
              "r2": 0.8348933796685221,
              "train_rmse": 1781.8202339883417,
              "train_r2": 0.9449149894696985
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3430.9254689365466,
              "r2": 0.8479488076717154,
              "train_rmse": 1782.6534950809767,
              "train_r2": 0.9448634568541092
            },
            {
              "k": 5,
              "added": "curbweight",
              "rmse": 3341.571544349422,
              "r2": 0.8557656205687374,
              "train_rmse": 1557.4630247536616,
              "train_r2": 0.9579136605181316
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3324.720908377625,
              "r2": 0.8572166222689213,
              "train_rmse": 1613.6844984399793,
              "train_r2": 0.9548203441808261
            },
            {
              "k": 7,
              "added": "peakrpm",
              "rmse": 3320.284661510506,
              "r2": 0.8575974059407235,
              "train_rmse": 1612.6148423439477,
              "train_r2": 0.9548802204171738
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 3318.8578035917885,
              "r2": 0.857719771719964,
              "train_rmse": 1610.4772620218962,
              "train_r2": 0.9549997569962941
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3318.857820216204,
              "r2": 0.8577197702945788,
              "train_rmse": 1610.4772478687312,
              "train_r2": 0.9549997577872347
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 3319.1894216150863,
              "r2": 0.8576913372114192,
              "train_rmse": 1612.4548957891413,
              "train_r2": 0.9548891703477004
            },
            {
              "k": 11,
              "added": "symboling",
              "rmse": 3322.165632640321,
              "r2": 0.8574360155379528,
              "train_rmse": 1610.5659238741448,
              "train_r2": 0.9549948020493152
            },
            {
              "k": 12,
              "added": "enginetype",
              "rmse": 3327.1929722437276,
              "r2": 0.857004212949724,
              "train_rmse": 1540.2214325151886,
              "train_r2": 0.9588403200781421
            },
            {
              "k": 13,
              "added": "doornumber",
              "rmse": 3342.014890534051,
              "r2": 0.8557273451626916,
              "train_rmse": 1532.6216779578504,
              "train_r2": 0.9592454978553911
            },
            {
              "k": 14,
              "added": "wheelbase",
              "rmse": 3358.9920639747106,
              "r2": 0.8542578345850014,
              "train_rmse": 1476.4287674731988,
              "train_r2": 0.9621792043300096
            },
            {
              "k": 15,
              "added": "stroke",
              "rmse": 3369.670717827979,
              "r2": 0.8533296966256307,
              "train_rmse": 1470.4884818289868,
              "train_r2": 0.9624829296049039
            },
            {
              "k": 16,
              "added": "boreratio",
              "rmse": 3401.1378489380254,
              "r2": 0.8505775919570029,
              "train_rmse": 1480.9723461948997,
              "train_r2": 0.9619460658540667
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 3451.865398117445,
              "r2": 0.8460871190488872,
              "train_rmse": 1439.7177358393865,
              "train_r2": 0.9640366306341903
            },
            {
              "k": 18,
              "added": "carlength",
              "rmse": 3492.0120347891634,
              "r2": 0.8424861575622753,
              "train_rmse": 1427.8772102022358,
              "train_r2": 0.9646257379998467
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 3523.9647335684044,
              "r2": 0.8395903949938777,
              "train_rmse": 1451.6697961333016,
              "train_r2": 0.9634370401340444
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 3550.988165176812,
              "r2": 0.8371207682872943,
              "train_rmse": 1464.7420492578885,
              "train_r2": 0.962775578032631
            },
            {
              "k": 21,
              "added": "carwidth",
              "rmse": 3602.0465149158726,
              "r2": 0.8324031329608741,
              "train_rmse": 1429.7004036695237,
              "train_r2": 0.964535344655406
            },
            {
              "k": 22,
              "added": "drivewheel",
              "rmse": 3639.3197605235223,
              "r2": 0.8289166705397828,
              "train_rmse": 1421.6082839966045,
              "train_r2": 0.9649356691814994
            },
            {
              "k": 23,
              "added": "enginelocation",
              "rmse": 3667.168003075563,
              "r2": 0.8262883779138206,
              "train_rmse": 1353.1912385395258,
              "train_r2": 0.9682295022903321
            },
            {
              "k": 24,
              "added": "fuelsystem",
              "rmse": 3750.6925897329093,
              "r2": 0.8182852406683572,
              "train_rmse": 1356.6158387613295,
              "train_r2": 0.9680684918946851
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "alpha": 0.3162,
            "l1_ratio": 0.3
          },
          "converged": true,
          "test": {
            "mse": 12292289.666287823,
            "rmse": 3506.036175838439,
            "mae": 2266.492978874155,
            "r2": 0.8412184459645042,
            "adj_r2": 0.6030461149112606,
            "mape": 18.69955630764423,
            "max_error": 13591.486238195335
          },
          "train": {
            "mse": 2029909.3940258562,
            "rmse": 1424.7488880591752,
            "mae": 1043.2475905665326,
            "r2": 0.9661957273390687,
            "adj_r2": 0.9576557005615702,
            "mape": 8.546410953902447,
            "max_error": 6317.9259362526755
          },
          "cv_rmse": 2208.431542994463,
          "predictions": [
            5910.85,
            18612.74,
            15317.89,
            -1629.8,
            10205.04,
            14702.19,
            5349.47,
            6987.58,
            17570.45,
            7211.41,
            21602.82,
            30774.53,
            12400.59,
            14276.88,
            4272.76,
            13734.76,
            11989.8,
            18628.47,
            9811.59,
            6200.96,
            10279.1,
            12817.18,
            12090.03,
            13995.29,
            19580.47,
            5324.11,
            7281.55,
            13282.86,
            7274.52,
            6611.65,
            9079.98,
            10436.42,
            20662.17,
            11371.2,
            7252.1,
            27723.51,
            11159.9,
            16181.07,
            5629.21,
            35647.21,
            3765.27
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 4.8545
            },
            {
              "name": "brand_audi",
              "value": 232.6794
            },
            {
              "name": "brand_bmw",
              "value": 1025.4502
            },
            {
              "name": "brand_buick",
              "value": 964.7255
            },
            {
              "name": "brand_chevrolet",
              "value": 2.8883
            },
            {
              "name": "brand_dodge",
              "value": -126.3699
            },
            {
              "name": "brand_honda",
              "value": 63.1152
            },
            {
              "name": "brand_isuzu",
              "value": -310.5634
            },
            {
              "name": "brand_jaguar",
              "value": 548.0118
            },
            {
              "name": "brand_mazda",
              "value": -184.1885
            },
            {
              "name": "brand_mercury",
              "value": -172.1235
            },
            {
              "name": "brand_mitsubishi",
              "value": -246.4091
            },
            {
              "name": "brand_nissan",
              "value": -174.8019
            },
            {
              "name": "brand_peugeot",
              "value": -425.2411
            },
            {
              "name": "brand_plymouth",
              "value": -258.8393
            },
            {
              "name": "brand_porsche",
              "value": 574.3568
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 108.8116
            },
            {
              "name": "brand_subaru",
              "value": -225.0735
            },
            {
              "name": "brand_toyota",
              "value": -294.781
            },
            {
              "name": "brand_volkswagen",
              "value": -308.2014
            },
            {
              "name": "brand_volvo",
              "value": -34.1055
            },
            {
              "name": "fueltype_diesel",
              "value": 50.274
            },
            {
              "name": "fueltype_gas",
              "value": -50.2798
            },
            {
              "name": "aspiration_std",
              "value": -189.5664
            },
            {
              "name": "aspiration_turbo",
              "value": 189.5647
            },
            {
              "name": "doornumber_four",
              "value": 136.6517
            },
            {
              "name": "doornumber_two",
              "value": -136.6533
            },
            {
              "name": "carbody_convertible",
              "value": 451.6622
            },
            {
              "name": "carbody_hardtop",
              "value": 103.4636
            },
            {
              "name": "carbody_hatchback",
              "value": -46.2453
            },
            {
              "name": "carbody_sedan",
              "value": 38.1809
            },
            {
              "name": "carbody_wagon",
              "value": -281.1902
            },
            {
              "name": "drivewheel_4wd",
              "value": -48.9742
            },
            {
              "name": "drivewheel_fwd",
              "value": -422.3092
            },
            {
              "name": "drivewheel_rwd",
              "value": 452.8899
            },
            {
              "name": "enginelocation_front",
              "value": -574.3501
            },
            {
              "name": "enginelocation_rear",
              "value": 574.3469
            },
            {
              "name": "enginetype_dohc",
              "value": 88.257
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -425.2336
            },
            {
              "name": "enginetype_ohc",
              "value": 138.9238
            },
            {
              "name": "enginetype_ohcf",
              "value": 78.2745
            },
            {
              "name": "enginetype_ohcv",
              "value": -130.7252
            },
            {
              "name": "enginetype_rotor",
              "value": 199.7953
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -27.7856
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -145.0726
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 199.7955
            },
            {
              "name": "fuelsystem_idi",
              "value": 50.2781
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 97.6184
            },
            {
              "name": "fuelsystem_spdi",
              "value": -108.87
            },
            {
              "name": "fuelsystem_spfi",
              "value": 50.6856
            },
            {
              "name": "symboling",
              "value": 129.2568
            },
            {
              "name": "wheelbase",
              "value": 686.5502
            },
            {
              "name": "carlength",
              "value": 404.5615
            },
            {
              "name": "carwidth",
              "value": 776.6695
            },
            {
              "name": "carheight",
              "value": 41.3696
            },
            {
              "name": "curbweight",
              "value": 816.8218
            },
            {
              "name": "cylindernumber",
              "value": 790.6159
            },
            {
              "name": "enginesize",
              "value": 1165.7406
            },
            {
              "name": "boreratio",
              "value": -27.114
            },
            {
              "name": "stroke",
              "value": 145.1411
            },
            {
              "name": "compressionratio",
              "value": -34.2623
            },
            {
              "name": "horsepower",
              "value": 864.5076
            },
            {
              "name": "peakrpm",
              "value": 55.4526
            },
            {
              "name": "citympg",
              "value": -166.1605
            },
            {
              "name": "highwaympg",
              "value": -138.8754
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4508.744977372975,
              "r2": 0.7374097446867584,
              "train_rmse": 3833.783884417572,
              "train_r2": 0.7552345033288964
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3573.111962204937,
              "r2": 0.8350848659425485,
              "train_rmse": 2223.1771340143273,
              "train_r2": 0.9176918052459536
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3357.954581127076,
              "r2": 0.8543478506629053,
              "train_rmse": 2021.965469989186,
              "train_r2": 0.9319164156066393
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3214.285044255532,
              "r2": 0.8665446349714301,
              "train_rmse": 2030.8874382593106,
              "train_r2": 0.9313142492896205
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 3149.86796714139,
              "r2": 0.8718401583558386,
              "train_rmse": 1761.497153790403,
              "train_r2": 0.9483275761171138
            },
            {
              "k": 6,
              "added": "enginelocation",
              "rmse": 3113.916035086253,
              "r2": 0.8747490414656566,
              "train_rmse": 1754.6990419546153,
              "train_r2": 0.9487256432742345
            },
            {
              "k": 7,
              "added": "symboling",
              "rmse": 3096.1014151286035,
              "r2": 0.8761780559962605,
              "train_rmse": 1749.9030771935893,
              "train_r2": 0.9490055476225212
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 3089.2135998650515,
              "r2": 0.8767283700144927,
              "train_rmse": 1720.9059635285569,
              "train_r2": 0.9506815723955626
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3088.6064498014102,
              "r2": 0.8767768205477192,
              "train_rmse": 1719.9344972426443,
              "train_r2": 0.9507372380362968
            },
            {
              "k": 10,
              "added": "cylindernumber",
              "rmse": 3099.267102942178,
              "r2": 0.8759247167399502,
              "train_rmse": 1737.100546849422,
              "train_r2": 0.9497489828825754
            },
            {
              "k": 11,
              "added": "curbweight",
              "rmse": 3102.223953715408,
              "r2": 0.8756878561584511,
              "train_rmse": 1558.952621643395,
              "train_r2": 0.9595274306437008
            },
            {
              "k": 12,
              "added": "peakrpm",
              "rmse": 3099.2081171869404,
              "r2": 0.8759294395369221,
              "train_rmse": 1558.7476835952261,
              "train_r2": 0.959538070895456
            },
            {
              "k": 13,
              "added": "carheight",
              "rmse": 3110.3489721197993,
              "r2": 0.8750358328584638,
              "train_rmse": 1559.7864535971034,
              "train_r2": 0.959484124200298
            },
            {
              "k": 14,
              "added": "carwidth",
              "rmse": 3126.106359675164,
              "r2": 0.8737664597454483,
              "train_rmse": 1488.9157851457148,
              "train_r2": 0.9630822511433436
            },
            {
              "k": 15,
              "added": "boreratio",
              "rmse": 3145.872329303565,
              "r2": 0.8721650961173567,
              "train_rmse": 1504.0267173385673,
              "train_r2": 0.9623290957801144
            },
            {
              "k": 16,
              "added": "wheelbase",
              "rmse": 3164.134203507652,
              "r2": 0.8706766181241341,
              "train_rmse": 1461.1048385418173,
              "train_r2": 0.964448518732359
            },
            {
              "k": 17,
              "added": "doornumber",
              "rmse": 3185.130503439094,
              "r2": 0.8689546168676482,
              "train_rmse": 1452.30546318598,
              "train_r2": 0.9648754406367037
            },
            {
              "k": 18,
              "added": "stroke",
              "rmse": 3205.701359365789,
              "r2": 0.8672564630856764,
              "train_rmse": 1451.5059601376083,
              "train_r2": 0.9649141025618785
            },
            {
              "k": 19,
              "added": "carlength",
              "rmse": 3232.4192516440203,
              "r2": 0.8650345423326291,
              "train_rmse": 1469.876852263985,
              "train_r2": 0.9640203574913986
            },
            {
              "k": 20,
              "added": "aspiration",
              "rmse": 3272.5641519429087,
              "r2": 0.8616613287614944,
              "train_rmse": 1434.2825805777516,
              "train_r2": 0.9657418118327078
            },
            {
              "k": 21,
              "added": "highwaympg",
              "rmse": 3315.1177000051575,
              "r2": 0.8580402693014108,
              "train_rmse": 1451.6751023447782,
              "train_r2": 0.9649059250523586
            },
            {
              "k": 22,
              "added": "citympg",
              "rmse": 3339.7544112482215,
              "r2": 0.8559224460618584,
              "train_rmse": 1461.0196262681416,
              "train_r2": 0.9644526653673339
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 3392.541553575776,
              "r2": 0.8513319606212176,
              "train_rmse": 1458.7300940839177,
              "train_r2": 0.9645639889875288
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3506.0392390056386,
              "r2": 0.8412181685146227,
              "train_rmse": 1424.7496422439947,
              "train_r2": 0.9661956915507606
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "alpha": 10.0,
            "l1_ratio": 0.99
          },
          "converged": true,
          "test": {
            "mse": 11046167.846485704,
            "rmse": 3323.5775673941635,
            "mae": 1964.563244392112,
            "r2": 0.8573148091675586,
            "adj_r2": 0.6432870229188966,
            "mape": 15.702371651328164,
            "max_error": 13507.676241538247
          },
          "train": {
            "mse": 2059293.624827209,
            "rmse": 1435.0239108904104,
            "mae": 1075.3900847877258,
            "r2": 0.9656955996396798,
            "adj_r2": 0.9597725377069626,
            "mape": 8.755577440327949,
            "max_error": 5829.226803391764
          },
          "cv_rmse": 1936.254536912859,
          "predictions": [
            6382.18,
            17168.16,
            14844.55,
            -525.51,
            10368.39,
            12021.97,
            5786.15,
            6428.84,
            17377.88,
            7337.59,
            21740.45,
            31349.5,
            12829.1,
            13343.93,
            5226.7,
            12479.07,
            11265.29,
            18675.79,
            9398.35,
            6278.23,
            10333.53,
            13915.33,
            11678.84,
            12804.37,
            18691.6,
            5872.92,
            6984.75,
            14361.48,
            7075.19,
            6436.48,
            9173.66,
            10573.53,
            21025.9,
            10394.46,
            7147.96,
            27807.32,
            12145.39,
            16176.97,
            5709.56,
            34271.25,
            4753.02
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 16.874
            },
            {
              "name": "brand_audi",
              "value": 188.2365
            },
            {
              "name": "brand_bmw",
              "value": 1128.3362
            },
            {
              "name": "brand_buick",
              "value": 1228.7271
            },
            {
              "name": "brand_chevrolet",
              "value": -31.2036
            },
            {
              "name": "brand_dodge",
              "value": -232.1418
            },
            {
              "name": "brand_honda",
              "value": 42.0717
            },
            {
              "name": "brand_isuzu",
              "value": -204.2561
            },
            {
              "name": "brand_jaguar",
              "value": 699.4817
            },
            {
              "name": "brand_mazda",
              "value": -121.101
            },
            {
              "name": "brand_mercury",
              "value": -123.2722
            },
            {
              "name": "brand_mitsubishi",
              "value": -378.9434
            },
            {
              "name": "brand_nissan",
              "value": -184.6292
            },
            {
              "name": "brand_peugeot",
              "value": -318.8996
            },
            {
              "name": "brand_plymouth",
              "value": -265.4153
            },
            {
              "name": "brand_porsche",
              "value": 693.9867
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 122.1287
            },
            {
              "name": "brand_subaru",
              "value": -196.677
            },
            {
              "name": "brand_toyota",
              "value": -420.0326
            },
            {
              "name": "brand_volkswagen",
              "value": -207.7388
            },
            {
              "name": "brand_volvo",
              "value": 38.8272
            },
            {
              "name": "fueltype_diesel",
              "value": 9.3812
            },
            {
              "name": "fueltype_gas",
              "value": -9.4531
            },
            {
              "name": "aspiration_std",
              "value": -283.1343
            },
            {
              "name": "aspiration_turbo",
              "value": 283.1566
            },
            {
              "name": "doornumber_four",
              "value": 149.6624
            },
            {
              "name": "doornumber_two",
              "value": -149.7015
            },
            {
              "name": "carbody_convertible",
              "value": 615.946
            },
            {
              "name": "carbody_hardtop",
              "value": -133.7751
            },
            {
              "name": "carbody_hatchback",
              "value": -0.0
            },
            {
              "name": "carbody_sedan",
              "value": 29.6645
            },
            {
              "name": "carbody_wagon",
              "value": -270.5396
            },
            {
              "name": "drivewheel_4wd",
              "value": -46.2795
            },
            {
              "name": "drivewheel_fwd",
              "value": -306.0344
            },
            {
              "name": "drivewheel_rwd",
              "value": 379.7456
            },
            {
              "name": "enginelocation_front",
              "value": -694.6698
            },
            {
              "name": "enginelocation_rear",
              "value": 694.3914
            },
            {
              "name": "enginetype_dohc",
              "value": -0.0
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -318.7444
            },
            {
              "name": "enginetype_ohc",
              "value": 30.3279
            },
            {
              "name": "enginetype_ohcf",
              "value": 16.6929
            },
            {
              "name": "enginetype_ohcv",
              "value": -158.2582
            },
            {
              "name": "enginetype_rotor",
              "value": 465.5611
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -56.1279
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -0.0
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -0.0878
            },
            {
              "name": "fuelsystem_idi",
              "value": 9.9248
            },
            {
              "name": "fuelsystem_mfi",
              "value": -80.1572
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 103.257
            },
            {
              "name": "fuelsystem_spdi",
              "value": -128.4987
            },
            {
              "name": "fuelsystem_spfi",
              "value": 37.9321
            },
            {
              "name": "symboling",
              "value": 260.7885
            },
            {
              "name": "wheelbase",
              "value": 785.4882
            },
            {
              "name": "carlength",
              "value": 127.5252
            },
            {
              "name": "carwidth",
              "value": 1022.9612
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 1039.6492
            },
            {
              "name": "cylindernumber",
              "value": 736.0259
            },
            {
              "name": "enginesize",
              "value": 1168.1938
            },
            {
              "name": "boreratio",
              "value": -194.3715
            },
            {
              "name": "stroke",
              "value": 26.4895
            },
            {
              "name": "compressionratio",
              "value": -0.0
            },
            {
              "name": "horsepower",
              "value": 721.5972
            },
            {
              "name": "peakrpm",
              "value": 143.3526
            },
            {
              "name": "citympg",
              "value": -103.4153
            },
            {
              "name": "highwaympg",
              "value": -81.2891
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4260.5597552500685,
              "r2": 0.7655228191442662,
              "train_rmse": 3863.923615698983,
              "train_r2": 0.7512926488127514
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3371.1342110258643,
              "r2": 0.8532022671987216,
              "train_rmse": 2244.930258815352,
              "train_r2": 0.9160467980379261
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3172.199470569779,
              "r2": 0.8700164963559477,
              "train_rmse": 1993.6943103812123,
              "train_r2": 0.9337861720181772
            },
            {
              "k": 4,
              "added": "symboling",
              "rmse": 3158.0474356624163,
              "r2": 0.8711736920345677,
              "train_rmse": 1990.6870858048244,
              "train_r2": 0.9339857710005971
            },
            {
              "k": 5,
              "added": "carbody",
              "rmse": 3135.33583327697,
              "r2": 0.8730199790693202,
              "train_rmse": 1940.5531868732805,
              "train_r2": 0.9372689353752311
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3115.35128621045,
              "r2": 0.8746335547244675,
              "train_rmse": 1955.476946584067,
              "train_r2": 0.9363003629242297
            },
            {
              "k": 7,
              "added": "fueltype",
              "rmse": 3104.2620974691554,
              "r2": 0.8755244577363549,
              "train_rmse": 1955.564806656232,
              "train_r2": 0.9362946387141339
            },
            {
              "k": 8,
              "added": "peakrpm",
              "rmse": 3078.8458660035435,
              "r2": 0.8775544073075483,
              "train_rmse": 1948.4800356412122,
              "train_r2": 0.9367553959590313
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3071.9391016828977,
              "r2": 0.8781031546670773,
              "train_rmse": 1929.0346383661933,
              "train_r2": 0.9380114312084596
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 3078.2417780217393,
              "r2": 0.8776024517097145,
              "train_rmse": 1931.7803026953159,
              "train_r2": 0.9378348445111506
            },
            {
              "k": 11,
              "added": "doornumber",
              "rmse": 3097.6042158294495,
              "r2": 0.8760578242341784,
              "train_rmse": 1924.4044453678991,
              "train_r2": 0.9383086519744483
            },
            {
              "k": 12,
              "added": "carlength",
              "rmse": 3144.071944964839,
              "r2": 0.8723113742092601,
              "train_rmse": 1851.190662299175,
              "train_r2": 0.9429134418781259
            },
            {
              "k": 13,
              "added": "wheelbase",
              "rmse": 3185.477179403266,
              "r2": 0.8689260888328565,
              "train_rmse": 1808.3336669233536,
              "train_r2": 0.9455260719192508
            },
            {
              "k": 14,
              "added": "enginelocation",
              "rmse": 3199.043551943702,
              "r2": 0.8678072711989269,
              "train_rmse": 1799.7775008197689,
              "train_r2": 0.9460403413080151
            },
            {
              "k": 15,
              "added": "horsepower",
              "rmse": 3097.9361067561313,
              "r2": 0.876031263392695,
              "train_rmse": 1615.2949579164144,
              "train_r2": 0.9565354455430405
            },
            {
              "k": 16,
              "added": "boreratio",
              "rmse": 3097.453152980283,
              "r2": 0.8760699126743785,
              "train_rmse": 1613.5865729687137,
              "train_r2": 0.95662733578697
            },
            {
              "k": 17,
              "added": "carwidth",
              "rmse": 3109.9824450605843,
              "r2": 0.875065282962215,
              "train_rmse": 1550.0318145445117,
              "train_r2": 0.9599767103723198
            },
            {
              "k": 18,
              "added": "stroke",
              "rmse": 3118.4909392158997,
              "r2": 0.8743807386281278,
              "train_rmse": 1549.4992474340213,
              "train_r2": 0.9600042084220257
            },
            {
              "k": 19,
              "added": "curbweight",
              "rmse": 3131.778515542447,
              "r2": 0.8733079558939771,
              "train_rmse": 1483.8813914001917,
              "train_r2": 0.9633199486937332
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3154.562136650706,
              "r2": 0.8714578869051215,
              "train_rmse": 1483.5815090021465,
              "train_r2": 0.9633347727764762
            },
            {
              "k": 21,
              "added": "aspiration",
              "rmse": 3200.5415380355644,
              "r2": 0.8676834409170766,
              "train_rmse": 1433.7892888738022,
              "train_r2": 0.9657546017907297
            },
            {
              "k": 22,
              "added": "highwaympg",
              "rmse": 3226.685287434548,
              "r2": 0.8655129460589581,
              "train_rmse": 1440.1845025180694,
              "train_r2": 0.9654484270081471
            },
            {
              "k": 23,
              "added": "citympg",
              "rmse": 3236.5353500215697,
              "r2": 0.8646905988282869,
              "train_rmse": 1442.6673974714643,
              "train_r2": 0.9653291896802102
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3323.4672739379926,
              "r2": 0.8573242790724431,
              "train_rmse": 1435.0459865255568,
              "train_r2": 0.9656945441907142
            }
          ]
        }
      }
    },
    {
      "key": "sgd",
      "name": "SGD 回歸",
      "en": "Stochastic Gradient Descent",
      "module": "sklearn.linear_model.SGDRegressor",
      "desc": "以隨機梯度下降逐步更新係數，需要標準化資料才能穩定收斂。",
      "grid": {
        "penalty": [
          "l2",
          "l1",
          "elasticnet"
        ],
        "alpha": [
          1e-05,
          0.0001,
          0.001,
          0.01,
          0.1
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "alpha": 0.1,
            "penalty": "elasticnet"
          },
          "converged": true,
          "test": {
            "mse": 23607078.513169814,
            "rmse": 4858.711610413795,
            "mae": 2786.8218831748245,
            "r2": 0.6950634329063089,
            "adj_r2": 0.2376585822657722,
            "mape": 18.85221192463169,
            "max_error": 22577.76467346104
          },
          "train": {
            "mse": 744214.0585412226,
            "rmse": 862.6784212794606,
            "mae": 688.3018271699087,
            "r2": 0.9762330250186531,
            "adj_r2": 0.9382058650484979,
            "mape": 6.337665194328483,
            "max_error": 1983.5674354844014
          },
          "cv_rmse": 2352.8920080342914,
          "predictions": [
            6888.51,
            16167.3,
            16713.47,
            1521.73,
            9623.11,
            12651.44,
            6935.4,
            7366.89,
            16485.99,
            8491.12,
            13784.41,
            22685.28,
            11334.48,
            11812.37,
            6528.66,
            12513.04,
            11410.04,
            19957.53,
            10411.33,
            6660.9,
            12422.04,
            13276.66,
            11488.17,
            12726.53,
            16900.68,
            6117.09,
            7540.37,
            13790.47,
            7688.48,
            7075.74,
            9159.49,
            10604.69,
            14560.74,
            10730.09,
            7139.92,
            18737.24,
            8436.84,
            17262.69,
            6824.05,
            33992.48,
            6482.82
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 869.7711
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 1609.9025
            },
            {
              "name": "brand_chevrolet",
              "value": 0.0
            },
            {
              "name": "brand_dodge",
              "value": 0.0
            },
            {
              "name": "brand_honda",
              "value": 31.5662
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 0.0
            },
            {
              "name": "brand_mazda",
              "value": 0.0
            },
            {
              "name": "brand_mercury",
              "value": 0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -22.3455
            },
            {
              "name": "brand_nissan",
              "value": 0.0
            },
            {
              "name": "brand_peugeot",
              "value": -177.0703
            },
            {
              "name": "brand_plymouth",
              "value": 0.0
            },
            {
              "name": "brand_porsche",
              "value": 0.0
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 502.9695
            },
            {
              "name": "brand_subaru",
              "value": -109.3411
            },
            {
              "name": "brand_toyota",
              "value": 0.0
            },
            {
              "name": "brand_volkswagen",
              "value": -200.395
            },
            {
              "name": "brand_volvo",
              "value": 170.1926
            },
            {
              "name": "fueltype_diesel",
              "value": 0.0
            },
            {
              "name": "fueltype_gas",
              "value": 0.0
            },
            {
              "name": "aspiration_std",
              "value": -317.3668
            },
            {
              "name": "aspiration_turbo",
              "value": 317.3668
            },
            {
              "name": "doornumber_four",
              "value": 0.0
            },
            {
              "name": "doornumber_two",
              "value": 0.0
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 13.4037
            },
            {
              "name": "carbody_sedan",
              "value": 0.0
            },
            {
              "name": "carbody_wagon",
              "value": -101.8013
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -97.5714
            },
            {
              "name": "drivewheel_rwd",
              "value": 309.7086
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": 0.0
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -177.0703
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": -109.3411
            },
            {
              "name": "enginetype_ohcv",
              "value": 2.5777
            },
            {
              "name": "enginetype_rotor",
              "value": 81.6793
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 31.5662
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -505.8341
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 81.6793
            },
            {
              "name": "fuelsystem_idi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spdi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 143.3158
            },
            {
              "name": "carlength",
              "value": 370.2508
            },
            {
              "name": "carwidth",
              "value": 932.965
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 637.2675
            },
            {
              "name": "cylindernumber",
              "value": 538.1653
            },
            {
              "name": "enginesize",
              "value": 426.0643
            },
            {
              "name": "boreratio",
              "value": 0.0
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 459.0087
            },
            {
              "name": "peakrpm",
              "value": 161.4898
            },
            {
              "name": "citympg",
              "value": -144.1661
            },
            {
              "name": "highwaympg",
              "value": -73.216
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4616.950768221193,
              "r2": 0.7246546481171394,
              "train_rmse": 3246.2393270826315,
              "train_r2": 0.6634596757883495
            },
            {
              "k": 2,
              "added": "horsepower",
              "rmse": 4382.505051684634,
              "r2": 0.7519083696378734,
              "train_rmse": 2881.398302549631,
              "train_r2": 0.7348554948672719
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 4188.468157815282,
              "r2": 0.7733907159688083,
              "train_rmse": 2677.377659097793,
              "train_r2": 0.7710739000486404
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 4076.6718503715615,
              "r2": 0.7853263346757577,
              "train_rmse": 2588.10821341642,
              "train_r2": 0.7860851663390807
            },
            {
              "k": 5,
              "added": "stroke",
              "rmse": 3972.4645269624757,
              "r2": 0.7961609822476488,
              "train_rmse": 2513.0024132190333,
              "train_r2": 0.7983204560981669
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3848.994471714781,
              "r2": 0.8086352964218262,
              "train_rmse": 2041.1511932375497,
              "train_r2": 0.8669464735354147
            },
            {
              "k": 7,
              "added": "symboling",
              "rmse": 3848.715339133484,
              "r2": 0.8086630513002385,
              "train_rmse": 2041.0023860552901,
              "train_r2": 0.8669658729789327
            },
            {
              "k": 8,
              "added": "peakrpm",
              "rmse": 3848.380410809416,
              "r2": 0.8086963514378183,
              "train_rmse": 2040.9847300638353,
              "train_r2": 0.8669681746315583
            },
            {
              "k": 9,
              "added": "enginelocation",
              "rmse": 3848.3804108094164,
              "r2": 0.8086963514378182,
              "train_rmse": 2040.9847300638353,
              "train_r2": 0.8669681746315583
            },
            {
              "k": 10,
              "added": "boreratio",
              "rmse": 3848.412332516907,
              "r2": 0.8086931777575752,
              "train_rmse": 2040.81565719435,
              "train_r2": 0.8669902141309309
            },
            {
              "k": 11,
              "added": "compressionratio",
              "rmse": 3859.5577493652204,
              "r2": 0.8075834828353426,
              "train_rmse": 2017.6344630350966,
              "train_r2": 0.8699947130800203
            },
            {
              "k": 12,
              "added": "fueltype",
              "rmse": 3863.5989304868785,
              "r2": 0.8071803293456803,
              "train_rmse": 2006.110148716832,
              "train_r2": 0.8714755987895517
            },
            {
              "k": 13,
              "added": "drivewheel",
              "rmse": 3889.442489322395,
              "r2": 0.8045921659821702,
              "train_rmse": 1979.9176067422777,
              "train_r2": 0.8748098169007948
            },
            {
              "k": 14,
              "added": "curbweight",
              "rmse": 3984.21526753923,
              "r2": 0.7949532674666311,
              "train_rmse": 1836.2742576021546,
              "train_r2": 0.8923160119522059
            },
            {
              "k": 15,
              "added": "doornumber",
              "rmse": 3984.159646007142,
              "r2": 0.7949589925256642,
              "train_rmse": 1828.7252806306135,
              "train_r2": 0.8931995760567675
            },
            {
              "k": 16,
              "added": "fuelsystem",
              "rmse": 4079.418900648707,
              "r2": 0.7850369230853325,
              "train_rmse": 1771.3121637123118,
              "train_r2": 0.8998003397026755
            },
            {
              "k": 17,
              "added": "carheight",
              "rmse": 4054.3838953869554,
              "r2": 0.7876672430909878,
              "train_rmse": 1776.856756813849,
              "train_r2": 0.899172064372636
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 4141.263068091589,
              "r2": 0.7784698196482228,
              "train_rmse": 1796.435786635256,
              "train_r2": 0.8969377937243901
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 4431.9748562964305,
              "r2": 0.7462758313886452,
              "train_rmse": 1975.53480085603,
              "train_r2": 0.8753634530495096
            },
            {
              "k": 20,
              "added": "carlength",
              "rmse": 4506.532136856732,
              "r2": 0.7376674340294458,
              "train_rmse": 1839.6318279009888,
              "train_r2": 0.8919218582947263
            },
            {
              "k": 21,
              "added": "carwidth",
              "rmse": 4626.980404830252,
              "r2": 0.7234570553520707,
              "train_rmse": 1545.0519094445997,
              "train_r2": 0.9237636334668825
            },
            {
              "k": 22,
              "added": "aspiration",
              "rmse": 4684.639946732644,
              "r2": 0.7165217799636424,
              "train_rmse": 1448.4287667424162,
              "train_r2": 0.933000691181659
            },
            {
              "k": 23,
              "added": "wheelbase",
              "rmse": 4749.230926321659,
              "r2": 0.7086507953939729,
              "train_rmse": 1423.2255336305307,
              "train_r2": 0.9353120344663773
            },
            {
              "k": 24,
              "added": "brand",
              "rmse": 4858.711610413795,
              "r2": 0.695063432906309,
              "train_rmse": 862.6784212794607,
              "train_r2": 0.9762330250186531
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "alpha": 0.1,
            "penalty": "elasticnet"
          },
          "converged": true,
          "test": {
            "mse": 12524683.794526255,
            "rmse": 3539.0229999996122,
            "mae": 2302.104862252963,
            "r2": 0.8382165722833445,
            "adj_r2": 0.5955414307083611,
            "mape": 18.308575310046287,
            "max_error": 15293.02677082314
          },
          "train": {
            "mse": 1707139.8112889775,
            "rmse": 1306.5756048882045,
            "mae": 987.5977427435726,
            "r2": 0.9703807024618355,
            "adj_r2": 0.9574559180815455,
            "mape": 8.322394981477785,
            "max_error": 3993.5370069946875
          },
          "cv_rmse": 3175.9805068897026,
          "predictions": [
            6164.54,
            18729.66,
            16259.99,
            -118.39,
            9825.64,
            14640.22,
            5546.98,
            7367.67,
            17712.12,
            7634.89,
            20143.45,
            29297.8,
            10881.76,
            13096.88,
            5311.08,
            13811.49,
            12154.1,
            19722.83,
            10410.85,
            6323.63,
            10479.2,
            13747.1,
            12144.77,
            14093.05,
            19379.77,
            5961.97,
            7478.03,
            14790.07,
            7533.36,
            6848.39,
            9365.05,
            10952.28,
            19936.98,
            11934.99,
            6933.03,
            26021.97,
            8269.31,
            16663.38,
            6109.99,
            36740.47,
            5250.62
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 523.6694
            },
            {
              "name": "brand_bmw",
              "value": 676.5501
            },
            {
              "name": "brand_buick",
              "value": 1444.1875
            },
            {
              "name": "brand_chevrolet",
              "value": 0.0
            },
            {
              "name": "brand_dodge",
              "value": 0.0
            },
            {
              "name": "brand_honda",
              "value": 125.4417
            },
            {
              "name": "brand_isuzu",
              "value": -122.9794
            },
            {
              "name": "brand_jaguar",
              "value": 901.271
            },
            {
              "name": "brand_mazda",
              "value": -68.9891
            },
            {
              "name": "brand_mercury",
              "value": 0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -162.8376
            },
            {
              "name": "brand_nissan",
              "value": 0.0
            },
            {
              "name": "brand_peugeot",
              "value": -307.6464
            },
            {
              "name": "brand_plymouth",
              "value": -121.5664
            },
            {
              "name": "brand_porsche",
              "value": 506.1398
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 169.1185
            },
            {
              "name": "brand_subaru",
              "value": -145.3234
            },
            {
              "name": "brand_toyota",
              "value": -33.9184
            },
            {
              "name": "brand_volkswagen",
              "value": -245.258
            },
            {
              "name": "brand_volvo",
              "value": 88.6594
            },
            {
              "name": "fueltype_diesel",
              "value": 0.0
            },
            {
              "name": "fueltype_gas",
              "value": 0.0
            },
            {
              "name": "aspiration_std",
              "value": -78.6332
            },
            {
              "name": "aspiration_turbo",
              "value": 78.6332
            },
            {
              "name": "doornumber_four",
              "value": 0.0
            },
            {
              "name": "doornumber_two",
              "value": 0.0
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 109.1616
            },
            {
              "name": "carbody_hatchback",
              "value": -14.5362
            },
            {
              "name": "carbody_sedan",
              "value": 3.3442
            },
            {
              "name": "carbody_wagon",
              "value": -131.2096
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -188.2831
            },
            {
              "name": "drivewheel_rwd",
              "value": 264.6258
            },
            {
              "name": "enginelocation_front",
              "value": -506.1398
            },
            {
              "name": "enginelocation_rear",
              "value": 506.1398
            },
            {
              "name": "enginetype_dohc",
              "value": 127.4148
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -307.6464
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_rotor",
              "value": 95.5912
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -389.1769
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 95.5912
            },
            {
              "name": "fuelsystem_idi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 152.3048
            },
            {
              "name": "fuelsystem_spdi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 525.7359
            },
            {
              "name": "carlength",
              "value": 564.0736
            },
            {
              "name": "carwidth",
              "value": 788.5584
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 915.8193
            },
            {
              "name": "cylindernumber",
              "value": 570.359
            },
            {
              "name": "enginesize",
              "value": 1328.0274
            },
            {
              "name": "boreratio",
              "value": 0.0
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 757.3873
            },
            {
              "name": "peakrpm",
              "value": 0.0
            },
            {
              "name": "citympg",
              "value": -61.226
            },
            {
              "name": "highwaympg",
              "value": -16.7797
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4443.108942479471,
              "r2": 0.7449994093227341,
              "train_rmse": 3359.012541088958,
              "train_r2": 0.8042377650161409
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3586.8568139028093,
              "r2": 0.8338136525808124,
              "train_rmse": 1818.889283896491,
              "train_r2": 0.9425991673074885
            },
            {
              "k": 3,
              "added": "horsepower",
              "rmse": 3328.995760559323,
              "r2": 0.8568492108345449,
              "train_rmse": 1624.411621538398,
              "train_r2": 0.9542176754420324
            },
            {
              "k": 4,
              "added": "carbody",
              "rmse": 3212.668556192775,
              "r2": 0.866678832626985,
              "train_rmse": 1623.1745507975315,
              "train_r2": 0.9542873799526929
            },
            {
              "k": 5,
              "added": "enginetype",
              "rmse": 3173.0338107024218,
              "r2": 0.8699481118064918,
              "train_rmse": 1538.0889003130962,
              "train_r2": 0.9589542174392562
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 3166.537765105841,
              "r2": 0.8704800684493118,
              "train_rmse": 1528.4654405453555,
              "train_r2": 0.959466238192347
            },
            {
              "k": 7,
              "added": "peakrpm",
              "rmse": 3170.698296269831,
              "r2": 0.8701394909701796,
              "train_rmse": 1531.3379073832127,
              "train_r2": 0.9593137436843723
            },
            {
              "k": 8,
              "added": "cylindernumber",
              "rmse": 3172.6582385145143,
              "r2": 0.8699788968434199,
              "train_rmse": 1530.4388144138136,
              "train_r2": 0.9593615058249482
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3180.041531990235,
              "r2": 0.8693730320385402,
              "train_rmse": 1523.9706425262052,
              "train_r2": 0.9597042850339004
            },
            {
              "k": 10,
              "added": "fueltype",
              "rmse": 3183.7971363746333,
              "r2": 0.8690643109755328,
              "train_rmse": 1516.6193785797248,
              "train_r2": 0.9600921008763351
            },
            {
              "k": 11,
              "added": "enginelocation",
              "rmse": 3207.5031223099663,
              "r2": 0.8671072042668186,
              "train_rmse": 1506.5808751148506,
              "train_r2": 0.960618653222983
            },
            {
              "k": 12,
              "added": "curbweight",
              "rmse": 3204.22884768636,
              "r2": 0.867378384308929,
              "train_rmse": 1360.024498000498,
              "train_r2": 0.9679078268511012
            },
            {
              "k": 13,
              "added": "stroke",
              "rmse": 3205.1679119015416,
              "r2": 0.8673006380124608,
              "train_rmse": 1365.4587854999525,
              "train_r2": 0.9676508513050331
            },
            {
              "k": 14,
              "added": "carheight",
              "rmse": 3202.613465244446,
              "r2": 0.8675120705325914,
              "train_rmse": 1368.6180293671625,
              "train_r2": 0.9675009865434285
            },
            {
              "k": 15,
              "added": "doornumber",
              "rmse": 3211.5313774828014,
              "r2": 0.8667731985150344,
              "train_rmse": 1353.6160936271585,
              "train_r2": 0.9682095494911511
            },
            {
              "k": 16,
              "added": "boreratio",
              "rmse": 3222.748167867162,
              "r2": 0.8658409412170687,
              "train_rmse": 1363.3686749504188,
              "train_r2": 0.9677498093252493
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 3239.494462579125,
              "r2": 0.8644430632740236,
              "train_rmse": 1339.9796215706606,
              "train_r2": 0.9688468438928205
            },
            {
              "k": 18,
              "added": "carwidth",
              "rmse": 3257.5567067800157,
              "r2": 0.8629272166557955,
              "train_rmse": 1297.373678336505,
              "train_r2": 0.97079643780572
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 3304.175098697686,
              "r2": 0.8589758891587249,
              "train_rmse": 1302.6594187115604,
              "train_r2": 0.9705579916264072
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 3314.0569120295686,
              "r2": 0.858131104738236,
              "train_rmse": 1298.1679943983852,
              "train_r2": 0.9707606671406724
            },
            {
              "k": 21,
              "added": "wheelbase",
              "rmse": 3348.934528869435,
              "r2": 0.8551292939088501,
              "train_rmse": 1268.1534634678026,
              "train_r2": 0.972097103491383
            },
            {
              "k": 22,
              "added": "drivewheel",
              "rmse": 3379.061871380164,
              "r2": 0.8525110274776196,
              "train_rmse": 1281.8511029395493,
              "train_r2": 0.9714910759613116
            },
            {
              "k": 23,
              "added": "carlength",
              "rmse": 3445.0617923234836,
              "r2": 0.846693243837898,
              "train_rmse": 1279.7192615673305,
              "train_r2": 0.9715858232607839
            },
            {
              "k": 24,
              "added": "fuelsystem",
              "rmse": 3539.022999999612,
              "r2": 0.8382165722833445,
              "train_rmse": 1306.5756048882045,
              "train_r2": 0.9703807024618355
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "alpha": 0.01,
            "penalty": "l1"
          },
          "converged": true,
          "test": {
            "mse": 10247161.280903863,
            "rmse": 3201.1187545768844,
            "mae": 2070.2058588634295,
            "r2": 0.8676357101235123,
            "adj_r2": 0.6690892753087807,
            "mape": 16.90616839921894,
            "max_error": 12399.711350570666
          },
          "train": {
            "mse": 1902763.8025243478,
            "rmse": 1379.4070474389885,
            "mae": 1038.6216699227607,
            "r2": 0.9683130948705465,
            "adj_r2": 0.9603079819957372,
            "mape": 8.487665049370136,
            "max_error": 5207.650215011163
          },
          "cv_rmse": 2223.0332227263984,
          "predictions": [
            6254.88,
            18440.73,
            15124.47,
            -1129.88,
            10159.04,
            13797.89,
            5617.58,
            6827.48,
            17617.07,
            7096.65,
            22252.71,
            32237.73,
            12186.21,
            13861.03,
            5265.27,
            13534.65,
            11111.22,
            18834.48,
            9856.83,
            6272.07,
            10298.67,
            13005.7,
            11379.46,
            13869.87,
            19459.04,
            5858.71,
            7367.78,
            13596.62,
            7452.1,
            6578.55,
            9242.58,
            10744.97,
            20775.23,
            11407.68,
            6978.47,
            28915.29,
            11646.82,
            16106.7,
            6016.15,
            36284.31,
            4894.15
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 382.0396
            },
            {
              "name": "brand_bmw",
              "value": 1369.097
            },
            {
              "name": "brand_buick",
              "value": 1196.7379
            },
            {
              "name": "brand_chevrolet",
              "value": 0.0
            },
            {
              "name": "brand_dodge",
              "value": 0.0
            },
            {
              "name": "brand_honda",
              "value": 132.2058
            },
            {
              "name": "brand_isuzu",
              "value": -146.9376
            },
            {
              "name": "brand_jaguar",
              "value": 583.5093
            },
            {
              "name": "brand_mazda",
              "value": 0.0
            },
            {
              "name": "brand_mercury",
              "value": -115.3282
            },
            {
              "name": "brand_mitsubishi",
              "value": -163.9305
            },
            {
              "name": "brand_nissan",
              "value": 0.0
            },
            {
              "name": "brand_peugeot",
              "value": -380.7303
            },
            {
              "name": "brand_plymouth",
              "value": -122.0093
            },
            {
              "name": "brand_porsche",
              "value": 621.3937
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 179.2632
            },
            {
              "name": "brand_subaru",
              "value": -135.8827
            },
            {
              "name": "brand_toyota",
              "value": -128.3801
            },
            {
              "name": "brand_volkswagen",
              "value": -60.2555
            },
            {
              "name": "brand_volvo",
              "value": 0.0
            },
            {
              "name": "fueltype_diesel",
              "value": 0.0
            },
            {
              "name": "fueltype_gas",
              "value": 0.0
            },
            {
              "name": "aspiration_std",
              "value": -138.2257
            },
            {
              "name": "aspiration_turbo",
              "value": 138.2257
            },
            {
              "name": "doornumber_four",
              "value": 72.7229
            },
            {
              "name": "doornumber_two",
              "value": -72.7229
            },
            {
              "name": "carbody_convertible",
              "value": 526.5532
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 0.0
            },
            {
              "name": "carbody_sedan",
              "value": 0.0
            },
            {
              "name": "carbody_wagon",
              "value": -262.6222
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -298.6522
            },
            {
              "name": "drivewheel_rwd",
              "value": 355.7508
            },
            {
              "name": "enginelocation_front",
              "value": -621.3937
            },
            {
              "name": "enginelocation_rear",
              "value": 621.3937
            },
            {
              "name": "enginetype_dohc",
              "value": 47.5507
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -380.7303
            },
            {
              "name": "enginetype_ohc",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcf",
              "value": 0.0
            },
            {
              "name": "enginetype_ohcv",
              "value": -222.1674
            },
            {
              "name": "enginetype_rotor",
              "value": 191.7278
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -79.4366
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 191.7278
            },
            {
              "name": "fuelsystem_idi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_spdi",
              "value": -37.9722
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 0.0
            },
            {
              "name": "wheelbase",
              "value": 717.2167
            },
            {
              "name": "carlength",
              "value": 268.9614
            },
            {
              "name": "carwidth",
              "value": 941.122
            },
            {
              "name": "carheight",
              "value": 0.0
            },
            {
              "name": "curbweight",
              "value": 1050.9507
            },
            {
              "name": "cylindernumber",
              "value": 556.1696
            },
            {
              "name": "enginesize",
              "value": 1369.3886
            },
            {
              "name": "boreratio",
              "value": 0.0
            },
            {
              "name": "stroke",
              "value": 0.0
            },
            {
              "name": "compressionratio",
              "value": 0.0
            },
            {
              "name": "horsepower",
              "value": 1115.9059
            },
            {
              "name": "peakrpm",
              "value": 3.0788
            },
            {
              "name": "citympg",
              "value": 0.0
            },
            {
              "name": "highwaympg",
              "value": 0.0
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4123.067742727849,
              "r2": 0.7804122022592062,
              "train_rmse": 3628.5528984062994,
              "train_r2": 0.7807387628871096
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3359.269344742955,
              "r2": 0.8542337719097806,
              "train_rmse": 2054.3997748560128,
              "train_r2": 0.9297146421728923
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3178.9420761226106,
              "r2": 0.8694633413995153,
              "train_rmse": 1973.5323356511328,
              "train_r2": 0.9351390305329688
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 3077.6281096156945,
              "r2": 0.8776512484104186,
              "train_rmse": 1974.7395662824395,
              "train_r2": 0.9350596539787276
            },
            {
              "k": 5,
              "added": "horsepower",
              "rmse": 2945.0235611424137,
              "r2": 0.8879672981930835,
              "train_rmse": 1786.9959073526934,
              "train_r2": 0.9468207683347691
            },
            {
              "k": 6,
              "added": "curbweight",
              "rmse": 2933.2553020428836,
              "r2": 0.8888608704342721,
              "train_rmse": 1637.6519281927929,
              "train_r2": 0.9553380023492448
            },
            {
              "k": 7,
              "added": "fueltype",
              "rmse": 2919.8395001832314,
              "r2": 0.8898751775127199,
              "train_rmse": 1627.3573771625356,
              "train_r2": 0.95589774290766
            },
            {
              "k": 8,
              "added": "doornumber",
              "rmse": 2919.56890624844,
              "r2": 0.8898955880374959,
              "train_rmse": 1626.9884545217874,
              "train_r2": 0.9559177366436805
            },
            {
              "k": 9,
              "added": "aspiration",
              "rmse": 2918.038006900172,
              "r2": 0.8900110260253321,
              "train_rmse": 1627.0126139140152,
              "train_r2": 0.9559164274658618
            },
            {
              "k": 10,
              "added": "stroke",
              "rmse": 2917.949850713737,
              "r2": 0.8900176716289929,
              "train_rmse": 1627.0050703216812,
              "train_r2": 0.9559168362490834
            },
            {
              "k": 11,
              "added": "boreratio",
              "rmse": 2918.218342848157,
              "r2": 0.8899974308776697,
              "train_rmse": 1626.932733327048,
              "train_r2": 0.9559207560557877
            },
            {
              "k": 12,
              "added": "compressionratio",
              "rmse": 2918.9095319063713,
              "r2": 0.889945315807792,
              "train_rmse": 1627.2904392156445,
              "train_r2": 0.9559013709415141
            },
            {
              "k": 13,
              "added": "carheight",
              "rmse": 2920.4048188899383,
              "r2": 0.8898325302035319,
              "train_rmse": 1624.8489406898186,
              "train_r2": 0.9560335980677488
            },
            {
              "k": 14,
              "added": "cylindernumber",
              "rmse": 2927.2609925077636,
              "r2": 0.8893146472524004,
              "train_rmse": 1623.0336554574608,
              "train_r2": 0.9561317819361864
            },
            {
              "k": 15,
              "added": "highwaympg",
              "rmse": 2929.3365949616423,
              "r2": 0.8891576265838611,
              "train_rmse": 1611.2336183485472,
              "train_r2": 0.9567673385200511
            },
            {
              "k": 16,
              "added": "fuelsystem",
              "rmse": 2951.006747760462,
              "r2": 0.8875116186641836,
              "train_rmse": 1556.3003974496394,
              "train_r2": 0.9596650243282608
            },
            {
              "k": 17,
              "added": "citympg",
              "rmse": 2950.713024721978,
              "r2": 0.8875340101987852,
              "train_rmse": 1555.8397991776774,
              "train_r2": 0.9596888956463505
            },
            {
              "k": 18,
              "added": "symboling",
              "rmse": 2950.7136371159345,
              "r2": 0.8875339635161704,
              "train_rmse": 1555.8589818211672,
              "train_r2": 0.9596879016130175
            },
            {
              "k": 19,
              "added": "carwidth",
              "rmse": 2973.4520034281863,
              "r2": 0.8857939456243118,
              "train_rmse": 1487.137357503698,
              "train_r2": 0.963170390895426
            },
            {
              "k": 20,
              "added": "carbody",
              "rmse": 2929.8854812615687,
              "r2": 0.8891160843723734,
              "train_rmse": 1430.921751084559,
              "train_r2": 0.9659021721922827
            },
            {
              "k": 21,
              "added": "wheelbase",
              "rmse": 2963.852817330324,
              "r2": 0.8865301374990396,
              "train_rmse": 1402.910685420402,
              "train_r2": 0.9672240726142314
            },
            {
              "k": 22,
              "added": "carlength",
              "rmse": 2978.0579029490477,
              "r2": 0.8854398595208618,
              "train_rmse": 1406.468212960503,
              "train_r2": 0.9670576342152799
            },
            {
              "k": 23,
              "added": "enginetype",
              "rmse": 3091.241483849224,
              "r2": 0.876566475988902,
              "train_rmse": 1407.0522469667108,
              "train_r2": 0.9670302699901008
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3201.1187545768844,
              "r2": 0.8676357101235123,
              "train_rmse": 1379.4070474389885,
              "train_r2": 0.9683130948705465
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "alpha": 0.1,
            "penalty": "l2"
          },
          "converged": true,
          "test": {
            "mse": 11611067.003480837,
            "rmse": 3407.5015779131836,
            "mae": 2029.8201955046402,
            "r2": 0.8500179126205286,
            "adj_r2": 0.6250447815513216,
            "mape": 16.31604673076945,
            "max_error": 13526.296898816945
          },
          "train": {
            "mse": 2072778.9368868128,
            "rmse": 1439.7148804144565,
            "mae": 1082.1725251037985,
            "r2": 0.9654709568115278,
            "adj_r2": 0.9595091076279068,
            "mape": 8.851343396057084,
            "max_error": 5868.986351698382
          },
          "cv_rmse": 1953.4064202976056,
          "predictions": [
            6301.73,
            17101.19,
            14934.1,
            -711.28,
            10318.6,
            11920.13,
            5661.81,
            6361.53,
            17355.52,
            7307.42,
            21901.87,
            31115.81,
            12802.04,
            13383.4,
            4447.06,
            12535.06,
            11453.66,
            18666.34,
            9428.2,
            6211.75,
            10298.07,
            13815.85,
            11859.15,
            12825.92,
            18674.35,
            5769.24,
            6874.09,
            14182.23,
            7039.04,
            6385.91,
            9102.84,
            10444.18,
            21031.07,
            10341.82,
            7147.37,
            27788.7,
            12115.75,
            16208.78,
            5626.29,
            34084.68,
            3938.44
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": -18.9953
            },
            {
              "name": "brand_audi",
              "value": 180.3323
            },
            {
              "name": "brand_bmw",
              "value": 1113.9393
            },
            {
              "name": "brand_buick",
              "value": 1234.0635
            },
            {
              "name": "brand_chevrolet",
              "value": -30.4649
            },
            {
              "name": "brand_dodge",
              "value": -249.4075
            },
            {
              "name": "brand_honda",
              "value": 55.7426
            },
            {
              "name": "brand_isuzu",
              "value": -275.31
            },
            {
              "name": "brand_jaguar",
              "value": 734.6832
            },
            {
              "name": "brand_mazda",
              "value": -168.6824
            },
            {
              "name": "brand_mercury",
              "value": -140.6141
            },
            {
              "name": "brand_mitsubishi",
              "value": -390.492
            },
            {
              "name": "brand_nissan",
              "value": -224.4779
            },
            {
              "name": "brand_peugeot",
              "value": -326.4816
            },
            {
              "name": "brand_plymouth",
              "value": -283.0708
            },
            {
              "name": "brand_porsche",
              "value": 695.7367
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 103.5098
            },
            {
              "name": "brand_subaru",
              "value": -260.8768
            },
            {
              "name": "brand_toyota",
              "value": -475.0473
            },
            {
              "name": "brand_volkswagen",
              "value": -249.778
            },
            {
              "name": "brand_volvo",
              "value": 39.258
            },
            {
              "name": "fueltype_diesel",
              "value": 46.3762
            },
            {
              "name": "fueltype_gas",
              "value": -46.3762
            },
            {
              "name": "aspiration_std",
              "value": -291.9892
            },
            {
              "name": "aspiration_turbo",
              "value": 291.9892
            },
            {
              "name": "doornumber_four",
              "value": 164.3957
            },
            {
              "name": "doornumber_two",
              "value": -164.3957
            },
            {
              "name": "carbody_convertible",
              "value": 620.3292
            },
            {
              "name": "carbody_hardtop",
              "value": -153.1384
            },
            {
              "name": "carbody_hatchback",
              "value": 12.7982
            },
            {
              "name": "carbody_sedan",
              "value": 21.3767
            },
            {
              "name": "carbody_wagon",
              "value": -295.3032
            },
            {
              "name": "drivewheel_4wd",
              "value": -86.2247
            },
            {
              "name": "drivewheel_fwd",
              "value": -359.6721
            },
            {
              "name": "drivewheel_rwd",
              "value": 405.8037
            },
            {
              "name": "enginelocation_front",
              "value": -695.7367
            },
            {
              "name": "enginelocation_rear",
              "value": 695.7367
            },
            {
              "name": "enginetype_dohc",
              "value": -0.9021
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -326.4816
            },
            {
              "name": "enginetype_ohc",
              "value": 49.1225
            },
            {
              "name": "enginetype_ohcf",
              "value": 100.12
            },
            {
              "name": "enginetype_ohcv",
              "value": -154.1333
            },
            {
              "name": "enginetype_rotor",
              "value": 470.6561
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -75.4577
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -18.2009
            },
            {
              "name": "fuelsystem_4bbl",
              "value": -13.6214
            },
            {
              "name": "fuelsystem_idi",
              "value": 46.3762
            },
            {
              "name": "fuelsystem_mfi",
              "value": -97.6253
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 102.4945
            },
            {
              "name": "fuelsystem_spdi",
              "value": -170.3637
            },
            {
              "name": "fuelsystem_spfi",
              "value": 75.3173
            },
            {
              "name": "symboling",
              "value": 283.1404
            },
            {
              "name": "wheelbase",
              "value": 691.4865
            },
            {
              "name": "carlength",
              "value": 247.9511
            },
            {
              "name": "carwidth",
              "value": 988.7114
            },
            {
              "name": "carheight",
              "value": 34.6305
            },
            {
              "name": "curbweight",
              "value": 929.5835
            },
            {
              "name": "cylindernumber",
              "value": 795.7888
            },
            {
              "name": "enginesize",
              "value": 1068.0166
            },
            {
              "name": "boreratio",
              "value": -210.3917
            },
            {
              "name": "stroke",
              "value": 78.3639
            },
            {
              "name": "compressionratio",
              "value": -74.1952
            },
            {
              "name": "horsepower",
              "value": 707.5532
            },
            {
              "name": "peakrpm",
              "value": 99.2508
            },
            {
              "name": "citympg",
              "value": -147.7364
            },
            {
              "name": "highwaympg",
              "value": -144.8639
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4257.620138100666,
              "r2": 0.7658462674214936,
              "train_rmse": 3862.4726190882034,
              "train_r2": 0.7514794049710887
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3380.586685259379,
              "r2": 0.8523778875809043,
              "train_rmse": 2240.490507731934,
              "train_r2": 0.9163785346221541
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3172.845653481327,
              "r2": 0.8699635352011437,
              "train_rmse": 1990.2517221024336,
              "train_r2": 0.93401464249588
            },
            {
              "k": 4,
              "added": "symboling",
              "rmse": 3159.4983055036905,
              "r2": 0.8710552941042438,
              "train_rmse": 1987.2958689808102,
              "train_r2": 0.9342104952990338
            },
            {
              "k": 5,
              "added": "carbody",
              "rmse": 3145.5272608575037,
              "r2": 0.872193138814404,
              "train_rmse": 1936.8775127106633,
              "train_r2": 0.9375063528094922
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3130.8390641421274,
              "r2": 0.8733839530732557,
              "train_rmse": 1955.023637706024,
              "train_r2": 0.9363298925631909
            },
            {
              "k": 7,
              "added": "fueltype",
              "rmse": 3118.4349614933344,
              "r2": 0.8743852483844087,
              "train_rmse": 1961.4305248419726,
              "train_r2": 0.9359118969934579
            },
            {
              "k": 8,
              "added": "peakrpm",
              "rmse": 3098.7910668182017,
              "r2": 0.8759628288347978,
              "train_rmse": 1956.6618535009973,
              "train_r2": 0.9362231428798596
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3091.7406923946787,
              "r2": 0.8765266058941358,
              "train_rmse": 1935.4415332957665,
              "train_r2": 0.9375989826473339
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 3104.5553905967167,
              "r2": 0.8755009355306951,
              "train_rmse": 1940.4965360374927,
              "train_r2": 0.9372725979549451
            },
            {
              "k": 11,
              "added": "doornumber",
              "rmse": 3124.80115374725,
              "r2": 0.8738718473111867,
              "train_rmse": 1932.707654470446,
              "train_r2": 0.9377751453782666
            },
            {
              "k": 12,
              "added": "carlength",
              "rmse": 3177.551409248743,
              "r2": 0.8695775261161186,
              "train_rmse": 1846.4605715630776,
              "train_r2": 0.9432047998965265
            },
            {
              "k": 13,
              "added": "wheelbase",
              "rmse": 3226.210511569563,
              "r2": 0.8655525201135248,
              "train_rmse": 1806.3415528138712,
              "train_r2": 0.94564602600652
            },
            {
              "k": 14,
              "added": "enginelocation",
              "rmse": 3235.7170766996724,
              "r2": 0.8647590090663166,
              "train_rmse": 1800.1297309324943,
              "train_r2": 0.9460192186120313
            },
            {
              "k": 15,
              "added": "horsepower",
              "rmse": 3127.4938013334518,
              "r2": 0.8736543838796118,
              "train_rmse": 1613.409562023957,
              "train_r2": 0.956636851254301
            },
            {
              "k": 16,
              "added": "boreratio",
              "rmse": 3130.452123283822,
              "r2": 0.8734152481308094,
              "train_rmse": 1613.536913287004,
              "train_r2": 0.9566300054169633
            },
            {
              "k": 17,
              "added": "carwidth",
              "rmse": 3143.9594958805396,
              "r2": 0.8723205077230781,
              "train_rmse": 1551.0569821726026,
              "train_r2": 0.9599237512665594
            },
            {
              "k": 18,
              "added": "stroke",
              "rmse": 3162.41099751243,
              "r2": 0.8708174403078404,
              "train_rmse": 1550.1342499246066,
              "train_r2": 0.9599714202404439
            },
            {
              "k": 19,
              "added": "curbweight",
              "rmse": 3171.1804319519424,
              "r2": 0.870099994846922,
              "train_rmse": 1485.2773082509366,
              "train_r2": 0.963250904920403
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3205.406913587684,
              "r2": 0.86728084712811,
              "train_rmse": 1485.7325372032822,
              "train_r2": 0.963228374695684
            },
            {
              "k": 21,
              "added": "aspiration",
              "rmse": 3261.71945445974,
              "r2": 0.8625766692736028,
              "train_rmse": 1432.7318388746678,
              "train_r2": 0.965805096577844
            },
            {
              "k": 22,
              "added": "highwaympg",
              "rmse": 3300.2956616511374,
              "r2": 0.8593068480042316,
              "train_rmse": 1442.5266354256391,
              "train_r2": 0.9653359550595497
            },
            {
              "k": 23,
              "added": "citympg",
              "rmse": 3312.3709925893368,
              "r2": 0.8582754104622489,
              "train_rmse": 1445.8078845885375,
              "train_r2": 0.9651780782803158
            },
            {
              "k": 24,
              "added": "drivewheel",
              "rmse": 3407.501577913184,
              "r2": 0.8500179126205285,
              "train_rmse": 1439.7148804144567,
              "train_r2": 0.9654709568115278
            }
          ]
        }
      }
    },
    {
      "key": "svr_linear",
      "name": "線性 SVR",
      "en": "Linear SVM Regression",
      "module": "sklearn.svm.SVR(kernel='linear')",
      "desc": "讓樣本盡量落在寬度 ε 的間隔內，間隔內的樣本不影響模型（ε-insensitive）；C 控制超出間隔的懲罰。",
      "grid": {
        "C": [
          0.1,
          1,
          10,
          100
        ],
        "epsilon": [
          0.01,
          0.05,
          0.1,
          0.2
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "C": 0.1,
            "epsilon": 0.1
          },
          "converged": true,
          "test": {
            "mse": 21160855.898128003,
            "rmse": 4600.093031464473,
            "mae": 2754.095524323892,
            "r2": 0.726661698069093,
            "adj_r2": 0.31665424517273244,
            "mape": 19.759714135909263,
            "max_error": 21522.76172016108
          },
          "train": {
            "mse": 538925.2301834957,
            "rmse": 734.1152703652851,
            "mae": 653.2462147087563,
            "r2": 0.9827890614056731,
            "adj_r2": 0.9552515596547502,
            "mape": 6.380535425277997,
            "max_error": 2211.1605601304836
          },
          "cv_rmse": 2507.92188865028,
          "predictions": [
            6662.47,
            15346.8,
            17118.07,
            179.07,
            9467.68,
            12818.13,
            6809.63,
            6669.08,
            17714.26,
            9296.19,
            14277.64,
            24105.0,
            11283.82,
            12095.01,
            6844.92,
            12615.47,
            11563.62,
            20788.99,
            10943.96,
            6105.63,
            12616.67,
            12766.76,
            12481.86,
            12923.88,
            17235.6,
            6348.76,
            6852.61,
            13735.23,
            7070.65,
            7050.41,
            9014.16,
            10563.77,
            16567.75,
            9124.08,
            7060.55,
            19792.24,
            8532.14,
            17243.89,
            6943.68,
            34996.18,
            7145.83
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 0.0
            },
            {
              "name": "brand_audi",
              "value": 714.1941
            },
            {
              "name": "brand_bmw",
              "value": 0.0
            },
            {
              "name": "brand_buick",
              "value": 1602.0708
            },
            {
              "name": "brand_chevrolet",
              "value": -52.5683
            },
            {
              "name": "brand_dodge",
              "value": -174.3122
            },
            {
              "name": "brand_honda",
              "value": 87.1538
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 0.0
            },
            {
              "name": "brand_mazda",
              "value": -237.5852
            },
            {
              "name": "brand_mercury",
              "value": -137.2737
            },
            {
              "name": "brand_mitsubishi",
              "value": -308.3866
            },
            {
              "name": "brand_nissan",
              "value": -124.5996
            },
            {
              "name": "brand_peugeot",
              "value": -325.4279
            },
            {
              "name": "brand_plymouth",
              "value": -65.5586
            },
            {
              "name": "brand_porsche",
              "value": 0.0
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 402.0492
            },
            {
              "name": "brand_subaru",
              "value": -113.4756
            },
            {
              "name": "brand_toyota",
              "value": -240.8583
            },
            {
              "name": "brand_volkswagen",
              "value": -337.5224
            },
            {
              "name": "brand_volvo",
              "value": 140.6312
            },
            {
              "name": "fueltype_diesel",
              "value": 49.2454
            },
            {
              "name": "fueltype_gas",
              "value": -49.2454
            },
            {
              "name": "aspiration_std",
              "value": -405.5073
            },
            {
              "name": "aspiration_turbo",
              "value": 405.5073
            },
            {
              "name": "doornumber_four",
              "value": -19.3366
            },
            {
              "name": "doornumber_two",
              "value": 19.3366
            },
            {
              "name": "carbody_convertible",
              "value": 0.0
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 18.1138
            },
            {
              "name": "carbody_sedan",
              "value": -3.3999
            },
            {
              "name": "carbody_wagon",
              "value": -20.0172
            },
            {
              "name": "drivewheel_4wd",
              "value": -46.8788
            },
            {
              "name": "drivewheel_fwd",
              "value": -276.6368
            },
            {
              "name": "drivewheel_rwd",
              "value": 337.1979
            },
            {
              "name": "enginelocation_front",
              "value": 0.0
            },
            {
              "name": "enginelocation_rear",
              "value": 0.0
            },
            {
              "name": "enginetype_dohc",
              "value": -44.5974
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -325.4279
            },
            {
              "name": "enginetype_ohc",
              "value": 267.0237
            },
            {
              "name": "enginetype_ohcf",
              "value": -113.4756
            },
            {
              "name": "enginetype_ohcv",
              "value": -4.0614
            },
            {
              "name": "enginetype_rotor",
              "value": 44.2216
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 87.1538
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -221.108
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 44.2216
            },
            {
              "name": "fuelsystem_idi",
              "value": 49.2454
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 136.6081
            },
            {
              "name": "fuelsystem_spdi",
              "value": -0.0
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 310.429
            },
            {
              "name": "wheelbase",
              "value": 241.6409
            },
            {
              "name": "carlength",
              "value": 339.5563
            },
            {
              "name": "carwidth",
              "value": 1124.1391
            },
            {
              "name": "carheight",
              "value": -234.602
            },
            {
              "name": "curbweight",
              "value": 920.5729
            },
            {
              "name": "cylindernumber",
              "value": 705.4539
            },
            {
              "name": "enginesize",
              "value": 344.1386
            },
            {
              "name": "boreratio",
              "value": -31.3187
            },
            {
              "name": "stroke",
              "value": -73.0969
            },
            {
              "name": "compressionratio",
              "value": 130.1073
            },
            {
              "name": "horsepower",
              "value": 230.0922
            },
            {
              "name": "peakrpm",
              "value": 301.6324
            },
            {
              "name": "citympg",
              "value": -301.783
            },
            {
              "name": "highwaympg",
              "value": 17.3856
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 5141.732389934755,
              "r2": 0.6585035439948319,
              "train_rmse": 3445.376686286455,
              "train_r2": 0.620903774329518
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 4780.843688425131,
              "r2": 0.7047592150026599,
              "train_rmse": 1922.6203324068667,
              "train_r2": 0.8819507857054806
            },
            {
              "k": 3,
              "added": "drivewheel",
              "rmse": 4156.531452543669,
              "r2": 0.7768332932117582,
              "train_rmse": 1789.8522813276381,
              "train_r2": 0.8976918059724002
            },
            {
              "k": 4,
              "added": "horsepower",
              "rmse": 4047.6647313768885,
              "r2": 0.7883704406423957,
              "train_rmse": 1455.3258646801726,
              "train_r2": 0.9323611001761665
            },
            {
              "k": 5,
              "added": "enginetype",
              "rmse": 3890.291295131959,
              "r2": 0.8045068676888283,
              "train_rmse": 1416.0908981545156,
              "train_r2": 0.9359589709207748
            },
            {
              "k": 6,
              "added": "cylindernumber",
              "rmse": 3800.0898114292163,
              "r2": 0.813467296750351,
              "train_rmse": 1427.0891700691893,
              "train_r2": 0.9349603403477097
            },
            {
              "k": 7,
              "added": "curbweight",
              "rmse": 3729.007521154095,
              "r2": 0.82038037680726,
              "train_rmse": 1125.0388820910382,
              "train_r2": 0.9595786230477084
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 3634.577483191529,
              "r2": 0.8293622461107121,
              "train_rmse": 1026.852962571025,
              "train_r2": 0.9663261665091494
            },
            {
              "k": 9,
              "added": "doornumber",
              "rmse": 3630.6791833257603,
              "r2": 0.8297280880301494,
              "train_rmse": 1026.0750426222294,
              "train_r2": 0.9663771682108742
            },
            {
              "k": 10,
              "added": "compressionratio",
              "rmse": 3630.3396285697254,
              "r2": 0.8297599354785165,
              "train_rmse": 1026.0745886508382,
              "train_r2": 0.9663771979626948
            },
            {
              "k": 11,
              "added": "enginelocation",
              "rmse": 3630.339628569725,
              "r2": 0.8297599354785165,
              "train_rmse": 1026.0745886508375,
              "train_r2": 0.9663771979626948
            },
            {
              "k": 12,
              "added": "peakrpm",
              "rmse": 3645.1834006530758,
              "r2": 0.8283649304936139,
              "train_rmse": 1041.1738109719502,
              "train_r2": 0.9653803629507924
            },
            {
              "k": 13,
              "added": "carbody",
              "rmse": 3657.604108817228,
              "r2": 0.8271932686572405,
              "train_rmse": 1035.8924234701706,
              "train_r2": 0.9657306906027987
            },
            {
              "k": 14,
              "added": "carheight",
              "rmse": 3663.6780518593428,
              "r2": 0.8266188545171234,
              "train_rmse": 1045.353283207136,
              "train_r2": 0.9651018653153091
            },
            {
              "k": 15,
              "added": "boreratio",
              "rmse": 3657.642411204167,
              "r2": 0.8271896493781994,
              "train_rmse": 1071.7442694407266,
              "train_r2": 0.9633175461942187
            },
            {
              "k": 16,
              "added": "stroke",
              "rmse": 3674.2017116392362,
              "r2": 0.8256213734690587,
              "train_rmse": 1074.452741184984,
              "train_r2": 0.9631319068891134
            },
            {
              "k": 17,
              "added": "symboling",
              "rmse": 3743.3333646103224,
              "r2": 0.8189976253030649,
              "train_rmse": 1110.1757180243612,
              "train_r2": 0.9606396014334136
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 3810.2271511790973,
              "r2": 0.8124707584162586,
              "train_rmse": 1122.2902960796112,
              "train_r2": 0.9597758889674001
            },
            {
              "k": 19,
              "added": "highwaympg",
              "rmse": 3855.0436662884085,
              "r2": 0.8080333147893957,
              "train_rmse": 1112.5197083673581,
              "train_r2": 0.9604732173367438
            },
            {
              "k": 20,
              "added": "wheelbase",
              "rmse": 3959.6142075911885,
              "r2": 0.7974776257498484,
              "train_rmse": 1114.1052034303245,
              "train_r2": 0.9603604747494818
            },
            {
              "k": 21,
              "added": "carlength",
              "rmse": 4056.2300174527213,
              "r2": 0.7874738319869878,
              "train_rmse": 1109.18679684809,
              "train_r2": 0.9607096930315804
            },
            {
              "k": 22,
              "added": "carwidth",
              "rmse": 4243.267528065007,
              "r2": 0.7674222899628698,
              "train_rmse": 881.0721619511844,
              "train_r2": 0.9752087172553079
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 4483.803164119205,
              "r2": 0.7403069418886328,
              "train_rmse": 898.9967877698334,
              "train_r2": 0.9741897435846657
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 4600.093031464473,
              "r2": 0.7266616980690929,
              "train_rmse": 734.1152703652837,
              "train_r2": 0.9827890614056731
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "C": 1,
            "epsilon": 0.2
          },
          "converged": true,
          "test": {
            "mse": 12206323.037908413,
            "rmse": 3493.7548623090906,
            "mae": 2240.665440774,
            "r2": 0.8423288912289623,
            "adj_r2": 0.6058222280724057,
            "mape": 16.922201178635785,
            "max_error": 16183.220514409582
          },
          "train": {
            "mse": 1536028.039382271,
            "rmse": 1239.365982824392,
            "mae": 1116.382342058223,
            "r2": 0.9733495339839359,
            "adj_r2": 0.9617202397223806,
            "mape": 10.059307610133075,
            "max_error": 2568.462781719658
          },
          "cv_rmse": 3208.1667112548216,
          "predictions": [
            5508.72,
            17069.49,
            16736.59,
            1574.66,
            9809.96,
            13355.98,
            5278.95,
            7010.19,
            15820.27,
            7592.98,
            20518.17,
            28533.1,
            10330.14,
            12401.27,
            6236.5,
            12893.83,
            11610.26,
            19986.27,
            9970.18,
            6736.75,
            10330.64,
            13164.1,
            11995.56,
            13277.27,
            18142.58,
            5694.92,
            7792.33,
            13816.77,
            7372.7,
            6497.96,
            9291.89,
            10248.1,
            19993.9,
            11511.47,
            7027.25,
            25131.78,
            7813.72,
            15814.69,
            7006.69,
            37285.46,
            5890.92
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 5.6765
            },
            {
              "name": "brand_audi",
              "value": 704.7257
            },
            {
              "name": "brand_bmw",
              "value": 632.8273
            },
            {
              "name": "brand_buick",
              "value": 1775.0075
            },
            {
              "name": "brand_chevrolet",
              "value": -0.0
            },
            {
              "name": "brand_dodge",
              "value": -0.0
            },
            {
              "name": "brand_honda",
              "value": 118.0018
            },
            {
              "name": "brand_isuzu",
              "value": -280.5901
            },
            {
              "name": "brand_jaguar",
              "value": 1061.254
            },
            {
              "name": "brand_mazda",
              "value": -568.6511
            },
            {
              "name": "brand_mercury",
              "value": -0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -488.2635
            },
            {
              "name": "brand_nissan",
              "value": -400.3067
            },
            {
              "name": "brand_peugeot",
              "value": -350.9783
            },
            {
              "name": "brand_plymouth",
              "value": -635.5567
            },
            {
              "name": "brand_porsche",
              "value": 572.6567
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 200.8497
            },
            {
              "name": "brand_subaru",
              "value": -274.0694
            },
            {
              "name": "brand_toyota",
              "value": -324.4088
            },
            {
              "name": "brand_volkswagen",
              "value": -276.2139
            },
            {
              "name": "brand_volvo",
              "value": 239.403
            },
            {
              "name": "fueltype_diesel",
              "value": -111.2227
            },
            {
              "name": "fueltype_gas",
              "value": 111.2227
            },
            {
              "name": "aspiration_std",
              "value": -231.3395
            },
            {
              "name": "aspiration_turbo",
              "value": 231.3395
            },
            {
              "name": "doornumber_four",
              "value": 100.2185
            },
            {
              "name": "doornumber_two",
              "value": -100.2185
            },
            {
              "name": "carbody_convertible",
              "value": 7.9768
            },
            {
              "name": "carbody_hardtop",
              "value": 23.8213
            },
            {
              "name": "carbody_hatchback",
              "value": -15.6883
            },
            {
              "name": "carbody_sedan",
              "value": 141.2114
            },
            {
              "name": "carbody_wagon",
              "value": -216.2033
            },
            {
              "name": "drivewheel_4wd",
              "value": -0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -366.1873
            },
            {
              "name": "drivewheel_rwd",
              "value": 376.5629
            },
            {
              "name": "enginelocation_front",
              "value": -572.6567
            },
            {
              "name": "enginelocation_rear",
              "value": 572.6567
            },
            {
              "name": "enginetype_dohc",
              "value": 150.5022
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -350.9783
            },
            {
              "name": "enginetype_ohc",
              "value": 165.0503
            },
            {
              "name": "enginetype_ohcf",
              "value": -46.0641
            },
            {
              "name": "enginetype_ohcv",
              "value": -81.7345
            },
            {
              "name": "enginetype_rotor",
              "value": 218.3886
            },
            {
              "name": "fuelsystem_1bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_2bbl",
              "value": -111.4409
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 218.3886
            },
            {
              "name": "fuelsystem_idi",
              "value": -111.2227
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": 83.7872
            },
            {
              "name": "fuelsystem_spdi",
              "value": 155.1852
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 170.207
            },
            {
              "name": "wheelbase",
              "value": 778.9611
            },
            {
              "name": "carlength",
              "value": 343.8788
            },
            {
              "name": "carwidth",
              "value": 773.3212
            },
            {
              "name": "carheight",
              "value": -116.8131
            },
            {
              "name": "curbweight",
              "value": 1247.202
            },
            {
              "name": "cylindernumber",
              "value": 872.4309
            },
            {
              "name": "enginesize",
              "value": 1295.3326
            },
            {
              "name": "boreratio",
              "value": -61.3234
            },
            {
              "name": "stroke",
              "value": 112.2975
            },
            {
              "name": "compressionratio",
              "value": -180.008
            },
            {
              "name": "horsepower",
              "value": 399.9674
            },
            {
              "name": "peakrpm",
              "value": -148.7195
            },
            {
              "name": "citympg",
              "value": 195.2086
            },
            {
              "name": "highwaympg",
              "value": 375.1349
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4247.937947312259,
              "r2": 0.7669100275625802,
              "train_rmse": 3318.491245656615,
              "train_r2": 0.808932414022332
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3523.831358490767,
              "r2": 0.8396025371350548,
              "train_rmse": 1821.696086813568,
              "train_r2": 0.942421875444826
            },
            {
              "k": 3,
              "added": "horsepower",
              "rmse": 3205.857556318971,
              "r2": 0.867243526982884,
              "train_rmse": 1633.0262718873475,
              "train_r2": 0.9537307982131303
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 3126.068780540922,
              "r2": 0.8737694946509166,
              "train_rmse": 1631.7087539193965,
              "train_r2": 0.9538054276473785
            },
            {
              "k": 5,
              "added": "carbody",
              "rmse": 3098.295241868361,
              "r2": 0.8760025190253302,
              "train_rmse": 1625.631628277416,
              "train_r2": 0.9541488804168431
            },
            {
              "k": 6,
              "added": "peakrpm",
              "rmse": 3085.1270454460664,
              "r2": 0.8770542931091441,
              "train_rmse": 1645.9201585251876,
              "train_r2": 0.9529972581588324
            },
            {
              "k": 7,
              "added": "carheight",
              "rmse": 3084.1752206584592,
              "r2": 0.8771301439364623,
              "train_rmse": 1619.9334013564405,
              "train_r2": 0.9544697552970092
            },
            {
              "k": 8,
              "added": "symboling",
              "rmse": 3101.015506875327,
              "r2": 0.8757846869226017,
              "train_rmse": 1613.2666344513443,
              "train_r2": 0.9548437397167557
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 3194.7619786865953,
              "r2": 0.8681608856984946,
              "train_rmse": 1607.470767840922,
              "train_r2": 0.9551676161609576
            },
            {
              "k": 10,
              "added": "enginetype",
              "rmse": 3290.6520886078974,
              "r2": 0.860127866811024,
              "train_rmse": 1457.5714637595252,
              "train_r2": 0.96313914723615
            },
            {
              "k": 11,
              "added": "cylindernumber",
              "rmse": 3112.5753304270497,
              "r2": 0.8748568725000263,
              "train_rmse": 1432.9694993081002,
              "train_r2": 0.9643729751146805
            },
            {
              "k": 12,
              "added": "wheelbase",
              "rmse": 3090.449756548432,
              "r2": 0.8766296953631076,
              "train_rmse": 1408.494162464179,
              "train_r2": 0.9655796115859145
            },
            {
              "k": 13,
              "added": "boreratio",
              "rmse": 3067.2364542878227,
              "r2": 0.8784760781499068,
              "train_rmse": 1391.8012374172138,
              "train_r2": 0.9663906509891929
            },
            {
              "k": 14,
              "added": "doornumber",
              "rmse": 3097.2390878854194,
              "r2": 0.8760870417077333,
              "train_rmse": 1388.1105262014094,
              "train_r2": 0.9665686619482279
            },
            {
              "k": 15,
              "added": "fueltype",
              "rmse": 3118.6393100626888,
              "r2": 0.8743687849749482,
              "train_rmse": 1359.217001347451,
              "train_r2": 0.9679459241490556
            },
            {
              "k": 16,
              "added": "highwaympg",
              "rmse": 3195.4935353557953,
              "r2": 0.868100500088185,
              "train_rmse": 1367.7274196518772,
              "train_r2": 0.9675432693704299
            },
            {
              "k": 17,
              "added": "drivewheel",
              "rmse": 3225.206608244493,
              "r2": 0.8656361794233493,
              "train_rmse": 1326.2714555264606,
              "train_r2": 0.969480985230245
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 3327.884590262922,
              "r2": 0.8569447581824491,
              "train_rmse": 1329.8438272948329,
              "train_r2": 0.9693163551335405
            },
            {
              "k": 19,
              "added": "carwidth",
              "rmse": 3399.6945908874454,
              "r2": 0.8507043785482974,
              "train_rmse": 1251.747256522397,
              "train_r2": 0.9728143976267044
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3373.3407947536152,
              "r2": 0.8530100307109594,
              "train_rmse": 1245.0067284070853,
              "train_r2": 0.9731063925765455
            },
            {
              "k": 21,
              "added": "stroke",
              "rmse": 3403.555295180932,
              "r2": 0.8503651048256893,
              "train_rmse": 1244.1719906873527,
              "train_r2": 0.9731424431171805
            },
            {
              "k": 22,
              "added": "curbweight",
              "rmse": 3437.094481207751,
              "r2": 0.8474015215383415,
              "train_rmse": 1274.2729275845365,
              "train_r2": 0.9718271633664748
            },
            {
              "k": 23,
              "added": "carlength",
              "rmse": 3466.3048385204825,
              "r2": 0.8447967650575086,
              "train_rmse": 1275.7346980226257,
              "train_r2": 0.9717624898734454
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 3493.7548623090865,
              "r2": 0.8423288912289626,
              "train_rmse": 1239.3659828243913,
              "train_r2": 0.973349533983936
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "C": 0.1,
            "epsilon": 0.2
          },
          "converged": true,
          "test": {
            "mse": 9429678.164646363,
            "rmse": 3070.778104104294,
            "mae": 2001.656331775793,
            "r2": 0.8781952757635192,
            "adj_r2": 0.695488189408798,
            "mape": 15.936031142164023,
            "max_error": 12004.862274963096
          },
          "train": {
            "mse": 1717837.46703628,
            "rmse": 1310.6629875892124,
            "mae": 1118.9168813727367,
            "r2": 0.9713926905832535,
            "adj_r2": 0.9641655808358649,
            "mape": 9.985988839844815,
            "max_error": 4419.8459075223
          },
          "cv_rmse": 2263.9978341961505,
          "predictions": [
            6156.79,
            17916.89,
            14771.35,
            -361.5,
            10357.17,
            13181.33,
            5038.12,
            6463.23,
            16126.55,
            7596.73,
            21793.99,
            31551.98,
            12087.52,
            12955.57,
            6967.14,
            12944.05,
            11533.91,
            18541.1,
            10039.87,
            6828.42,
            9809.83,
            12212.53,
            11748.8,
            13298.29,
            18225.16,
            5060.11,
            7701.37,
            12905.08,
            7785.32,
            6291.89,
            8997.57,
            11181.91,
            19886.49,
            11391.98,
            7139.56,
            29310.14,
            12479.11,
            16196.19,
            5918.96,
            36467.84,
            5982.44
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 199.5262
            },
            {
              "name": "brand_audi",
              "value": 263.2442
            },
            {
              "name": "brand_bmw",
              "value": 1306.8163
            },
            {
              "name": "brand_buick",
              "value": 1241.2064
            },
            {
              "name": "brand_chevrolet",
              "value": -35.3237
            },
            {
              "name": "brand_dodge",
              "value": -296.5915
            },
            {
              "name": "brand_honda",
              "value": -70.9493
            },
            {
              "name": "brand_isuzu",
              "value": -186.2385
            },
            {
              "name": "brand_jaguar",
              "value": 599.9793
            },
            {
              "name": "brand_mazda",
              "value": -236.2942
            },
            {
              "name": "brand_mercury",
              "value": -129.9778
            },
            {
              "name": "brand_mitsubishi",
              "value": -577.0708
            },
            {
              "name": "brand_nissan",
              "value": -265.4774
            },
            {
              "name": "brand_peugeot",
              "value": -357.1602
            },
            {
              "name": "brand_plymouth",
              "value": -728.5355
            },
            {
              "name": "brand_porsche",
              "value": 566.4199
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 324.6619
            },
            {
              "name": "brand_subaru",
              "value": -171.5007
            },
            {
              "name": "brand_toyota",
              "value": -297.3969
            },
            {
              "name": "brand_volkswagen",
              "value": -109.2795
            },
            {
              "name": "brand_volvo",
              "value": -41.468
            },
            {
              "name": "fueltype_diesel",
              "value": 44.7328
            },
            {
              "name": "fueltype_gas",
              "value": -44.7328
            },
            {
              "name": "aspiration_std",
              "value": -397.9055
            },
            {
              "name": "aspiration_turbo",
              "value": 397.9055
            },
            {
              "name": "doornumber_four",
              "value": 180.1792
            },
            {
              "name": "doornumber_two",
              "value": -180.1792
            },
            {
              "name": "carbody_convertible",
              "value": 663.9783
            },
            {
              "name": "carbody_hardtop",
              "value": 0.0
            },
            {
              "name": "carbody_hatchback",
              "value": 18.8823
            },
            {
              "name": "carbody_sedan",
              "value": -38.5853
            },
            {
              "name": "carbody_wagon",
              "value": -310.5265
            },
            {
              "name": "drivewheel_4wd",
              "value": 0.0
            },
            {
              "name": "drivewheel_fwd",
              "value": -341.9267
            },
            {
              "name": "drivewheel_rwd",
              "value": 349.9221
            },
            {
              "name": "enginelocation_front",
              "value": -566.4199
            },
            {
              "name": "enginelocation_rear",
              "value": 566.4199
            },
            {
              "name": "enginetype_dohc",
              "value": -67.5808
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -357.1602
            },
            {
              "name": "enginetype_ohc",
              "value": 201.6403
            },
            {
              "name": "enginetype_ohcf",
              "value": 122.6976
            },
            {
              "name": "enginetype_ohcv",
              "value": -231.6946
            },
            {
              "name": "enginetype_rotor",
              "value": 250.8247
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -83.2152
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 73.0175
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 250.8247
            },
            {
              "name": "fuelsystem_idi",
              "value": 44.7328
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -77.4299
            },
            {
              "name": "fuelsystem_spdi",
              "value": -148.0609
            },
            {
              "name": "fuelsystem_spfi",
              "value": -0.0
            },
            {
              "name": "symboling",
              "value": -195.7546
            },
            {
              "name": "wheelbase",
              "value": 1223.3647
            },
            {
              "name": "carlength",
              "value": -87.2963
            },
            {
              "name": "carwidth",
              "value": 803.8235
            },
            {
              "name": "carheight",
              "value": -206.8778
            },
            {
              "name": "curbweight",
              "value": 1110.5932
            },
            {
              "name": "cylindernumber",
              "value": 394.911
            },
            {
              "name": "enginesize",
              "value": 1916.4038
            },
            {
              "name": "boreratio",
              "value": -307.7071
            },
            {
              "name": "stroke",
              "value": 215.2839
            },
            {
              "name": "compressionratio",
              "value": -581.9954
            },
            {
              "name": "horsepower",
              "value": 1144.4065
            },
            {
              "name": "peakrpm",
              "value": 393.525
            },
            {
              "name": "citympg",
              "value": -53.1881
            },
            {
              "name": "highwaympg",
              "value": 374.4727
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4219.563084424837,
              "r2": 0.7700135600238344,
              "train_rmse": 3672.1097420173905,
              "train_r2": 0.7754431817851317
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3614.788471860962,
              "r2": 0.8312153142260092,
              "train_rmse": 2148.39570574743,
              "train_r2": 0.9231359092987267
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3356.102749693239,
              "r2": 0.854508453702099,
              "train_rmse": 1863.9511974920342,
              "train_r2": 0.9421419200463875
            },
            {
              "k": 4,
              "added": "symboling",
              "rmse": 3278.8120188660805,
              "r2": 0.8611326016627412,
              "train_rmse": 1807.0939778342777,
              "train_r2": 0.9456178441906771
            },
            {
              "k": 5,
              "added": "enginelocation",
              "rmse": 3202.5274555744754,
              "r2": 0.8675191866520959,
              "train_rmse": 1807.0114476900915,
              "train_r2": 0.9456228113531243
            },
            {
              "k": 6,
              "added": "horsepower",
              "rmse": 3028.533448831332,
              "r2": 0.8815235557275115,
              "train_rmse": 1662.6748685832008,
              "train_r2": 0.9539627251920713
            },
            {
              "k": 7,
              "added": "drivewheel",
              "rmse": 3009.7236871383757,
              "r2": 0.8829906639766804,
              "train_rmse": 1648.870354981303,
              "train_r2": 0.9547240092615472
            },
            {
              "k": 8,
              "added": "carbody",
              "rmse": 2985.064191401372,
              "r2": 0.8849001886498872,
              "train_rmse": 1644.3372912823588,
              "train_r2": 0.9549726119835684
            },
            {
              "k": 9,
              "added": "carwidth",
              "rmse": 2932.1988988340254,
              "r2": 0.8889409088755202,
              "train_rmse": 1501.207116028351,
              "train_r2": 0.96247020679516
            },
            {
              "k": 10,
              "added": "cylindernumber",
              "rmse": 2926.9333642547167,
              "r2": 0.8893394223711757,
              "train_rmse": 1499.7344260284922,
              "train_r2": 0.9625438044228819
            },
            {
              "k": 11,
              "added": "boreratio",
              "rmse": 2921.931811565621,
              "r2": 0.8897172935087501,
              "train_rmse": 1482.441342086613,
              "train_r2": 0.9634026214161878
            },
            {
              "k": 12,
              "added": "peakrpm",
              "rmse": 2922.5759775944593,
              "r2": 0.8896686625286896,
              "train_rmse": 1485.7273862095742,
              "train_r2": 0.9632401949041376
            },
            {
              "k": 13,
              "added": "fuelsystem",
              "rmse": 2926.9552915165627,
              "r2": 0.8893377643269029,
              "train_rmse": 1489.262016620782,
              "train_r2": 0.963065079490065
            },
            {
              "k": 14,
              "added": "compressionratio",
              "rmse": 2909.2428972430516,
              "r2": 0.8906730511545392,
              "train_rmse": 1465.699787901836,
              "train_r2": 0.9642245592758302
            },
            {
              "k": 15,
              "added": "fueltype",
              "rmse": 2920.033843442215,
              "r2": 0.8898605173033829,
              "train_rmse": 1463.8865012585609,
              "train_r2": 0.9643130235053868
            },
            {
              "k": 16,
              "added": "carheight",
              "rmse": 2942.109283478041,
              "r2": 0.8881889146595547,
              "train_rmse": 1459.9693676495876,
              "train_r2": 0.9645037536280239
            },
            {
              "k": 17,
              "added": "aspiration",
              "rmse": 2978.726184966678,
              "r2": 0.885388438712905,
              "train_rmse": 1412.020279386112,
              "train_r2": 0.9667970393453087
            },
            {
              "k": 18,
              "added": "curbweight",
              "rmse": 3043.3872944725344,
              "r2": 0.8803585387267402,
              "train_rmse": 1402.2006742758977,
              "train_r2": 0.9672572399215696
            },
            {
              "k": 19,
              "added": "citympg",
              "rmse": 3074.239386256103,
              "r2": 0.8779205322874584,
              "train_rmse": 1407.4589003252868,
              "train_r2": 0.9670112100171832
            },
            {
              "k": 20,
              "added": "wheelbase",
              "rmse": 3093.0698981795417,
              "r2": 0.8764204153395287,
              "train_rmse": 1347.0776788959777,
              "train_r2": 0.9697809906905946
            },
            {
              "k": 21,
              "added": "carlength",
              "rmse": 3056.7072200483435,
              "r2": 0.879308982705187,
              "train_rmse": 1336.9155279349566,
              "train_r2": 0.9702352062394743
            },
            {
              "k": 22,
              "added": "stroke",
              "rmse": 3032.9082262082466,
              "r2": 0.8811810253047377,
              "train_rmse": 1335.8562569833791,
              "train_r2": 0.9702823543055401
            },
            {
              "k": 23,
              "added": "doornumber",
              "rmse": 3054.8696895671637,
              "r2": 0.8794540451844535,
              "train_rmse": 1318.1887175340353,
              "train_r2": 0.9710632252983814
            },
            {
              "k": 24,
              "added": "highwaympg",
              "rmse": 3070.778104104294,
              "r2": 0.8781952757635192,
              "train_rmse": 1310.6629875892138,
              "train_r2": 0.9713926905832534
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "C": 1,
            "epsilon": 0.2
          },
          "converged": true,
          "test": {
            "mse": 9453918.901414895,
            "rmse": 3074.7225730811706,
            "mae": 1688.7020600335336,
            "r2": 0.8778821541271467,
            "adj_r2": 0.6947053853178666,
            "mape": 13.407867787044363,
            "max_error": 12644.143668701461
          },
          "train": {
            "mse": 1850675.9043581053,
            "rmse": 1360.3954955666773,
            "mae": 1190.2776992688964,
            "r2": 0.969170823240117,
            "adj_r2": 0.9638477999146696,
            "mape": 10.610992112258701,
            "max_error": 3516.7869216279796
          },
          "cv_rmse": 2046.9646956424099,
          "predictions": [
            7049.53,
            17123.76,
            14715.81,
            -383.87,
            10183.69,
            10699.09,
            6475.54,
            5137.19,
            14979.09,
            8601.22,
            21051.71,
            31331.71,
            13033.93,
            14686.48,
            9916.65,
            10588.65,
            9185.0,
            19280.33,
            8952.49,
            8176.14,
            10261.18,
            14317.91,
            9940.5,
            11409.34,
            18348.76,
            7001.34,
            7668.5,
            15794.02,
            7620.39,
            5436.93,
            8399.83,
            10889.59,
            20300.33,
            9074.73,
            7012.51,
            28670.86,
            14266.81,
            15276.18,
            5956.41,
            34449.47,
            8726.6
          ],
          "coef": [
            {
              "name": "brand_alfa-romero",
              "value": 231.5996
            },
            {
              "name": "brand_audi",
              "value": 180.6871
            },
            {
              "name": "brand_bmw",
              "value": 1162.8544
            },
            {
              "name": "brand_buick",
              "value": 841.4625
            },
            {
              "name": "brand_chevrolet",
              "value": -151.254
            },
            {
              "name": "brand_dodge",
              "value": -528.3979
            },
            {
              "name": "brand_honda",
              "value": 244.1071
            },
            {
              "name": "brand_isuzu",
              "value": 0.0
            },
            {
              "name": "brand_jaguar",
              "value": 360.5746
            },
            {
              "name": "brand_mazda",
              "value": 76.3133
            },
            {
              "name": "brand_mercury",
              "value": 0.0
            },
            {
              "name": "brand_mitsubishi",
              "value": -741.0487
            },
            {
              "name": "brand_nissan",
              "value": -241.892
            },
            {
              "name": "brand_peugeot",
              "value": -366.2048
            },
            {
              "name": "brand_plymouth",
              "value": -495.4542
            },
            {
              "name": "brand_porsche",
              "value": 700.0841
            },
            {
              "name": "brand_renault",
              "value": 0.0
            },
            {
              "name": "brand_saab",
              "value": 432.5577
            },
            {
              "name": "brand_subaru",
              "value": -169.9851
            },
            {
              "name": "brand_toyota",
              "value": -377.4764
            },
            {
              "name": "brand_volkswagen",
              "value": -57.1373
            },
            {
              "name": "brand_volvo",
              "value": 12.5976
            },
            {
              "name": "fueltype_diesel",
              "value": 367.0732
            },
            {
              "name": "fueltype_gas",
              "value": -367.0732
            },
            {
              "name": "aspiration_std",
              "value": -506.1096
            },
            {
              "name": "aspiration_turbo",
              "value": 506.1096
            },
            {
              "name": "doornumber_four",
              "value": 324.1148
            },
            {
              "name": "doornumber_two",
              "value": -324.1148
            },
            {
              "name": "carbody_convertible",
              "value": 845.7735
            },
            {
              "name": "carbody_hardtop",
              "value": -122.6101
            },
            {
              "name": "carbody_hatchback",
              "value": -55.1087
            },
            {
              "name": "carbody_sedan",
              "value": -60.2316
            },
            {
              "name": "carbody_wagon",
              "value": -208.6174
            },
            {
              "name": "drivewheel_4wd",
              "value": -188.5261
            },
            {
              "name": "drivewheel_fwd",
              "value": -121.7612
            },
            {
              "name": "drivewheel_rwd",
              "value": 208.3914
            },
            {
              "name": "enginelocation_front",
              "value": -700.0841
            },
            {
              "name": "enginelocation_rear",
              "value": 700.0841
            },
            {
              "name": "enginetype_dohc",
              "value": -115.0579
            },
            {
              "name": "enginetype_dohcv",
              "value": 0.0
            },
            {
              "name": "enginetype_l",
              "value": -366.2048
            },
            {
              "name": "enginetype_ohc",
              "value": 242.0649
            },
            {
              "name": "enginetype_ohcf",
              "value": 183.5735
            },
            {
              "name": "enginetype_ohcv",
              "value": -594.6662
            },
            {
              "name": "enginetype_rotor",
              "value": 733.6814
            },
            {
              "name": "fuelsystem_1bbl",
              "value": -473.9133
            },
            {
              "name": "fuelsystem_2bbl",
              "value": 254.9322
            },
            {
              "name": "fuelsystem_4bbl",
              "value": 0.0
            },
            {
              "name": "fuelsystem_idi",
              "value": 367.0732
            },
            {
              "name": "fuelsystem_mfi",
              "value": 0.0
            },
            {
              "name": "fuelsystem_mpfi",
              "value": -196.2569
            },
            {
              "name": "fuelsystem_spdi",
              "value": -146.4125
            },
            {
              "name": "fuelsystem_spfi",
              "value": 0.0
            },
            {
              "name": "symboling",
              "value": 391.4848
            },
            {
              "name": "wheelbase",
              "value": 2634.8778
            },
            {
              "name": "carlength",
              "value": -1728.1404
            },
            {
              "name": "carwidth",
              "value": 779.9155
            },
            {
              "name": "carheight",
              "value": -429.4946
            },
            {
              "name": "curbweight",
              "value": 2622.9024
            },
            {
              "name": "cylindernumber",
              "value": 643.7369
            },
            {
              "name": "enginesize",
              "value": 2938.3341
            },
            {
              "name": "boreratio",
              "value": -710.7135
            },
            {
              "name": "stroke",
              "value": -366.3043
            },
            {
              "name": "compressionratio",
              "value": -1441.3177
            },
            {
              "name": "horsepower",
              "value": 111.2446
            },
            {
              "name": "peakrpm",
              "value": 962.8247
            },
            {
              "name": "citympg",
              "value": -251.7123
            },
            {
              "name": "highwaympg",
              "value": 840.1826
            }
          ],
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4168.325796829124,
              "r2": 0.7755650052842304,
              "train_rmse": 3843.495518404216,
              "train_r2": 0.7539154686017998
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3491.0408323482957,
              "r2": 0.8425737612437842,
              "train_rmse": 2275.063962288715,
              "train_r2": 0.9137778635985705
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3188.5174400791243,
              "r2": 0.8686757721603242,
              "train_rmse": 1968.3589636318875,
              "train_r2": 0.9354583354459295
            },
            {
              "k": 4,
              "added": "boreratio",
              "rmse": 3073.557607852309,
              "r2": 0.877974673754685,
              "train_rmse": 1956.7174586445005,
              "train_r2": 0.9362195179595124
            },
            {
              "k": 5,
              "added": "aspiration",
              "rmse": 3005.500945010256,
              "r2": 0.8833187695999308,
              "train_rmse": 1824.6337701345226,
              "train_r2": 0.9445396029764396
            },
            {
              "k": 6,
              "added": "drivewheel",
              "rmse": 2971.814097846371,
              "r2": 0.8859197302098474,
              "train_rmse": 1814.7422161139875,
              "train_r2": 0.9451392877329261
            },
            {
              "k": 7,
              "added": "carheight",
              "rmse": 2962.1290412441376,
              "r2": 0.8866620872064344,
              "train_rmse": 1815.2375448198836,
              "train_r2": 0.9451093354962778
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 2995.729106758314,
              "r2": 0.8840762716411695,
              "train_rmse": 1773.2842713065697,
              "train_r2": 0.9476172515851051
            },
            {
              "k": 9,
              "added": "compressionratio",
              "rmse": 2951.7322302007988,
              "r2": 0.887456303049025,
              "train_rmse": 1778.2121216012704,
              "train_r2": 0.947325710046843
            },
            {
              "k": 10,
              "added": "peakrpm",
              "rmse": 2974.4208752611876,
              "r2": 0.8857195075258172,
              "train_rmse": 1747.3611792870927,
              "train_r2": 0.9491375913335752
            },
            {
              "k": 11,
              "added": "horsepower",
              "rmse": 2985.528074695141,
              "r2": 0.8848644125158794,
              "train_rmse": 1756.6691045048708,
              "train_r2": 0.9485942755851243
            },
            {
              "k": 12,
              "added": "symboling",
              "rmse": 2992.1495041632124,
              "r2": 0.8843531411078692,
              "train_rmse": 1771.6386643528608,
              "train_r2": 0.9477144288048033
            },
            {
              "k": 13,
              "added": "cylindernumber",
              "rmse": 2999.609040369396,
              "r2": 0.8837757987886481,
              "train_rmse": 1752.455813758804,
              "train_r2": 0.9488405684413944
            },
            {
              "k": 14,
              "added": "fuelsystem",
              "rmse": 3043.927889056342,
              "r2": 0.880316031307201,
              "train_rmse": 1741.8771488654581,
              "train_r2": 0.949456350033584
            },
            {
              "k": 15,
              "added": "stroke",
              "rmse": 3093.286556214565,
              "r2": 0.8764031021532185,
              "train_rmse": 1760.5681372432302,
              "train_r2": 0.9483658261429083
            },
            {
              "k": 16,
              "added": "curbweight",
              "rmse": 3115.516605852523,
              "r2": 0.8746202489468078,
              "train_rmse": 1619.8972231626833,
              "train_r2": 0.9562874160722241
            },
            {
              "k": 17,
              "added": "citympg",
              "rmse": 3084.490720425061,
              "r2": 0.8771050043831515,
              "train_rmse": 1609.417067827679,
              "train_r2": 0.9568511959764584
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 3065.314057644886,
              "r2": 0.8786283611400592,
              "train_rmse": 1601.2980115784053,
              "train_r2": 0.95728544502469
            },
            {
              "k": 19,
              "added": "carlength",
              "rmse": 3079.69295435422,
              "r2": 0.877487020690408,
              "train_rmse": 1604.2680265248798,
              "train_r2": 0.9571268480420709
            },
            {
              "k": 20,
              "added": "doornumber",
              "rmse": 3117.600639095904,
              "r2": 0.8744524546479455,
              "train_rmse": 1592.3770715449607,
              "train_r2": 0.9577600506782595
            },
            {
              "k": 21,
              "added": "carbody",
              "rmse": 3143.4067524168213,
              "r2": 0.8723653987600315,
              "train_rmse": 1497.2069861732534,
              "train_r2": 0.9626582001244743
            },
            {
              "k": 22,
              "added": "enginelocation",
              "rmse": 3319.9006310560917,
              "r2": 0.8576303451467758,
              "train_rmse": 1498.6787749340829,
              "train_r2": 0.9625847483506444
            },
            {
              "k": 23,
              "added": "carwidth",
              "rmse": 3106.9900351297347,
              "r2": 0.8753055904452426,
              "train_rmse": 1470.5159464731419,
              "train_r2": 0.9639777335659102
            },
            {
              "k": 24,
              "added": "wheelbase",
              "rmse": 3074.7225730811097,
              "r2": 0.8778821541271515,
              "train_rmse": 1360.3954955666861,
              "train_r2": 0.9691708232401166
            }
          ]
        }
      }
    },
    {
      "key": "svr_poly",
      "name": "多項式核 SVR",
      "en": "SVR (Polynomial Kernel)",
      "module": "sklearn.svm.SVR(kernel='poly')",
      "desc": "多項式核 K(a,b)=(γaᵀb+r)^d，不必真的展開多項式特徵就能擬合非線性關係。",
      "grid": {
        "degree": [
          2,
          3
        ],
        "coef0": [
          0,
          1
        ],
        "C": [
          0.1,
          1,
          10,
          100
        ],
        "epsilon": [
          0.01,
          0.05,
          0.1,
          0.2
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "C": 10,
            "coef0": 1,
            "degree": 2,
            "epsilon": 0.1
          },
          "converged": true,
          "test": {
            "mse": 21336436.93561171,
            "rmse": 4619.138116100417,
            "mae": 2699.669849309387,
            "r2": 0.7243936885486789,
            "adj_r2": 0.31098422137169734,
            "mape": 18.235268174012102,
            "max_error": 21880.677866903647
          },
          "train": {
            "mse": 273672.3702518199,
            "rmse": 523.1370472943203,
            "mae": 513.7533833749562,
            "r2": 0.99126008934901,
            "adj_r2": 0.977276232307426,
            "mape": 5.139487076247415,
            "max_error": 561.5391206275326
          },
          "cv_rmse": 2389.567435349744,
          "predictions": [
            6659.56,
            14812.29,
            16342.26,
            4007.0,
            9394.7,
            13035.02,
            6698.99,
            7614.74,
            16935.8,
            8459.49,
            14042.49,
            23141.7,
            11285.35,
            12011.93,
            6565.49,
            13163.76,
            10994.66,
            18963.7,
            10249.25,
            6820.83,
            12336.24,
            12318.96,
            12426.74,
            13328.42,
            17204.36,
            6947.73,
            7464.38,
            11778.33,
            7666.66,
            7210.63,
            9210.38,
            9938.9,
            15187.45,
            10262.26,
            7094.67,
            19434.32,
            8768.81,
            17661.39,
            6850.36,
            36706.6,
            6748.4
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4500.910533669917,
              "r2": 0.7383215111467956,
              "train_rmse": 3243.621115480845,
              "train_r2": 0.6640023212061072
            },
            {
              "k": 2,
              "added": "citympg",
              "rmse": 3618.749702517781,
              "r2": 0.8308451894380234,
              "train_rmse": 2479.4951241426324,
              "train_r2": 0.8036628166022519
            },
            {
              "k": 3,
              "added": "carbody",
              "rmse": 3294.0679720001117,
              "r2": 0.8598373256849114,
              "train_rmse": 2425.2324971841435,
              "train_r2": 0.8121622847074413
            },
            {
              "k": 4,
              "added": "boreratio",
              "rmse": 2829.350632648664,
              "r2": 0.8965951746335837,
              "train_rmse": 2293.6204671065793,
              "train_r2": 0.8319961825750452
            },
            {
              "k": 5,
              "added": "enginelocation",
              "rmse": 2829.3506326486763,
              "r2": 0.8965951746335828,
              "train_rmse": 2293.62046710655,
              "train_r2": 0.8319961825750494
            },
            {
              "k": 6,
              "added": "peakrpm",
              "rmse": 3120.537163855646,
              "r2": 0.8742158322268744,
              "train_rmse": 2160.351531355303,
              "train_r2": 0.850952433601013
            },
            {
              "k": 7,
              "added": "stroke",
              "rmse": 2902.2839989455174,
              "r2": 0.8911954449425277,
              "train_rmse": 2272.8820717266344,
              "train_r2": 0.8350205523751782
            },
            {
              "k": 8,
              "added": "horsepower",
              "rmse": 2855.1941636449037,
              "r2": 0.8946975303499184,
              "train_rmse": 1830.561736829173,
              "train_r2": 0.8929849645080937
            },
            {
              "k": 9,
              "added": "doornumber",
              "rmse": 3061.626790793912,
              "r2": 0.878920181453067,
              "train_rmse": 1926.0153715356848,
              "train_r2": 0.8815335056497196
            },
            {
              "k": 10,
              "added": "drivewheel",
              "rmse": 3372.718535075323,
              "r2": 0.8530642544022402,
              "train_rmse": 1074.1382924414866,
              "train_r2": 0.963153483322754
            },
            {
              "k": 11,
              "added": "carlength",
              "rmse": 2776.232327896008,
              "r2": 0.9004413780827297,
              "train_rmse": 510.57037607458506,
              "train_r2": 0.9916749420549132
            },
            {
              "k": 12,
              "added": "highwaympg",
              "rmse": 2822.687176653256,
              "r2": 0.8970816623228983,
              "train_rmse": 511.5908321301201,
              "train_r2": 0.9916416308960575
            },
            {
              "k": 13,
              "added": "enginetype",
              "rmse": 2986.407046781785,
              "r2": 0.8847966081862059,
              "train_rmse": 506.50142013508975,
              "train_r2": 0.9918071052829838
            },
            {
              "k": 14,
              "added": "cylindernumber",
              "rmse": 2961.678117144968,
              "r2": 0.8866965913792978,
              "train_rmse": 495.3787833954271,
              "train_r2": 0.9921629820103431
            },
            {
              "k": 15,
              "added": "symboling",
              "rmse": 2935.2454171163154,
              "r2": 0.8887100109517565,
              "train_rmse": 518.5663118837354,
              "train_r2": 0.9914121462676816
            },
            {
              "k": 16,
              "added": "carheight",
              "rmse": 2997.84611765213,
              "r2": 0.8839123726366909,
              "train_rmse": 517.5342261075624,
              "train_r2": 0.9914462965054085
            },
            {
              "k": 17,
              "added": "curbweight",
              "rmse": 3043.9811620710116,
              "r2": 0.8803118419953342,
              "train_rmse": 516.6302031441107,
              "train_r2": 0.991476153431797
            },
            {
              "k": 18,
              "added": "fueltype",
              "rmse": 3171.00935489739,
              "r2": 0.8701140100133941,
              "train_rmse": 543.5252884557386,
              "train_r2": 0.9905655725395611
            },
            {
              "k": 19,
              "added": "compressionratio",
              "rmse": 3163.088138189715,
              "r2": 0.8707621128180529,
              "train_rmse": 545.33312646634,
              "train_r2": 0.9905027078226208
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3204.4464945327068,
              "r2": 0.8673603670835063,
              "train_rmse": 547.0728857296455,
              "train_r2": 0.9904420133309505
            },
            {
              "k": 21,
              "added": "wheelbase",
              "rmse": 3553.1419866841557,
              "r2": 0.8369231223547882,
              "train_rmse": 542.6150374701386,
              "train_r2": 0.9905971460692427
            },
            {
              "k": 22,
              "added": "carwidth",
              "rmse": 3728.751875615882,
              "r2": 0.8204050039398018,
              "train_rmse": 514.6043393105977,
              "train_r2": 0.9915428715429198
            },
            {
              "k": 23,
              "added": "aspiration",
              "rmse": 3844.9106308302485,
              "r2": 0.809041162635906,
              "train_rmse": 528.1247644612946,
              "train_r2": 0.99109263796317
            },
            {
              "k": 24,
              "added": "brand",
              "rmse": 4619.1381161004165,
              "r2": 0.724393688548679,
              "train_rmse": 523.1370472943198,
              "train_r2": 0.99126008934901
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "C": 100,
            "coef0": 1,
            "degree": 3,
            "epsilon": 0.05
          },
          "converged": true,
          "test": {
            "mse": 14344820.752738383,
            "rmse": 3787.4557096734984,
            "mae": 2490.287356376639,
            "r2": 0.8147055598822155,
            "adj_r2": 0.5367638997055387,
            "mape": 19.939203571327493,
            "max_error": 14185.143983405862
          },
          "train": {
            "mse": 202945.75340032854,
            "rmse": 450.49500929569524,
            "mae": 386.71213814877103,
            "r2": 0.9964788410332177,
            "adj_r2": 0.9949423353022582,
            "mape": 3.6973183851308113,
            "max_error": 1571.7747215519885
          },
          "cv_rmse": 2538.4624313303616,
          "predictions": [
            5743.48,
            16974.69,
            14770.83,
            -468.56,
            9269.16,
            12864.06,
            2816.16,
            3598.35,
            16899.02,
            7984.07,
            19228.28,
            24808.05,
            11465.63,
            13044.8,
            5361.01,
            11841.61,
            10909.36,
            18968.71,
            9706.18,
            7322.92,
            8470.86,
            13727.11,
            11101.68,
            13074.89,
            17280.74,
            6464.98,
            8325.78,
            14138.73,
            8615.27,
            6532.04,
            8110.24,
            10969.45,
            15952.1,
            9562.61,
            6998.13,
            27129.86,
            8449.76,
            15479.2,
            5190.09,
            34114.33,
            4776.25
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 3948.400809266841,
              "r2": 0.7986230648324315,
              "train_rmse": 3123.064503521573,
              "train_r2": 0.8307738116813941
            },
            {
              "k": 2,
              "added": "citympg",
              "rmse": 3469.9455131482787,
              "r2": 0.8444705726190205,
              "train_rmse": 2555.8280581081863,
              "train_r2": 0.8866637259269204
            },
            {
              "k": 3,
              "added": "peakrpm",
              "rmse": 3235.0073193984194,
              "r2": 0.864818333012702,
              "train_rmse": 2174.372780486461,
              "train_r2": 0.9179698190466056
            },
            {
              "k": 4,
              "added": "enginelocation",
              "rmse": 3245.991800599739,
              "r2": 0.863898754584651,
              "train_rmse": 2127.3604662874914,
              "train_r2": 0.921478636463341
            },
            {
              "k": 5,
              "added": "drivewheel",
              "rmse": 3146.0890568653954,
              "r2": 0.872147481733502,
              "train_rmse": 1274.9655344071598,
              "train_r2": 0.9717965294240583
            },
            {
              "k": 6,
              "added": "highwaympg",
              "rmse": 3046.7573776934246,
              "r2": 0.8800934229961145,
              "train_rmse": 1274.3612859918308,
              "train_r2": 0.9718232562077733
            },
            {
              "k": 7,
              "added": "aspiration",
              "rmse": 3177.0453938657206,
              "r2": 0.8696190615720496,
              "train_rmse": 867.5017112018294,
              "train_r2": 0.9869429116037156
            },
            {
              "k": 8,
              "added": "curbweight",
              "rmse": 3557.0176850066177,
              "r2": 0.8365671661390112,
              "train_rmse": 659.9730760310499,
              "train_r2": 0.992442848977781
            },
            {
              "k": 9,
              "added": "cylindernumber",
              "rmse": 3752.7307792048337,
              "r2": 0.8180876932912244,
              "train_rmse": 637.4893379231187,
              "train_r2": 0.9929489870045951
            },
            {
              "k": 10,
              "added": "brand",
              "rmse": 3681.2159293107134,
              "r2": 0.8249549445439189,
              "train_rmse": 503.9573558019735,
              "train_r2": 0.9955935054108317
            },
            {
              "k": 11,
              "added": "carheight",
              "rmse": 3232.791802436395,
              "r2": 0.8650034297931559,
              "train_rmse": 463.99807259279305,
              "train_r2": 0.9962645922363016
            },
            {
              "k": 12,
              "added": "horsepower",
              "rmse": 3080.069123422216,
              "r2": 0.8774570901690933,
              "train_rmse": 469.173557860752,
              "train_r2": 0.9961807972049165
            },
            {
              "k": 13,
              "added": "boreratio",
              "rmse": 3037.8811488820115,
              "r2": 0.8807910616481629,
              "train_rmse": 468.00222360087025,
              "train_r2": 0.9961998433709965
            },
            {
              "k": 14,
              "added": "stroke",
              "rmse": 3008.6926860849685,
              "r2": 0.8830708149132929,
              "train_rmse": 472.7806983366799,
              "train_r2": 0.9961218452064019
            },
            {
              "k": 15,
              "added": "carwidth",
              "rmse": 3032.94159211025,
              "r2": 0.8811784109664345,
              "train_rmse": 471.3281609264925,
              "train_r2": 0.996145638527384
            },
            {
              "k": 16,
              "added": "fueltype",
              "rmse": 3067.2422040106912,
              "r2": 0.878475622541389,
              "train_rmse": 462.0516090354849,
              "train_r2": 0.9962958664376451
            },
            {
              "k": 17,
              "added": "compressionratio",
              "rmse": 3064.0449069061046,
              "r2": 0.8787288448186609,
              "train_rmse": 453.33714467792356,
              "train_r2": 0.9964342714869715
            },
            {
              "k": 18,
              "added": "fuelsystem",
              "rmse": 3125.295092929878,
              "r2": 0.8738319698550221,
              "train_rmse": 466.76276003473225,
              "train_r2": 0.9962199454911546
            },
            {
              "k": 19,
              "added": "symboling",
              "rmse": 3200.057678652042,
              "r2": 0.8677234452528821,
              "train_rmse": 472.4009031569993,
              "train_r2": 0.9961280735185706
            },
            {
              "k": 20,
              "added": "carlength",
              "rmse": 3227.3064944636794,
              "r2": 0.8654611577140535,
              "train_rmse": 470.56712502771046,
              "train_r2": 0.9961580754642776
            },
            {
              "k": 21,
              "added": "carbody",
              "rmse": 3345.2430572781373,
              "r2": 0.8554484947464229,
              "train_rmse": 459.1116200642637,
              "train_r2": 0.996342854545698
            },
            {
              "k": 22,
              "added": "wheelbase",
              "rmse": 3494.394313904911,
              "r2": 0.8422711697958546,
              "train_rmse": 456.49318639513416,
              "train_r2": 0.9963844509034342
            },
            {
              "k": 23,
              "added": "doornumber",
              "rmse": 3601.0712959847747,
              "r2": 0.8324938711073515,
              "train_rmse": 464.8881258058874,
              "train_r2": 0.9962502477781962
            },
            {
              "k": 24,
              "added": "enginetype",
              "rmse": 3787.4557096735257,
              "r2": 0.8147055598822128,
              "train_rmse": 450.4950092954261,
              "train_r2": 0.9964788410332218
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "C": 100,
            "coef0": 1,
            "degree": 2,
            "epsilon": 0.2
          },
          "converged": true,
          "test": {
            "mse": 9507408.500272801,
            "rmse": 3083.4085847115366,
            "mae": 2093.89022914704,
            "r2": 0.8771912200650667,
            "adj_r2": 0.6929780501626667,
            "mape": 16.83733850557532,
            "max_error": 10788.51908637843
          },
          "train": {
            "mse": 1342187.6766425583,
            "rmse": 1158.528237309112,
            "mae": 1026.3436769307775,
            "r2": 0.9776484219852873,
            "adj_r2": 0.9720017075394652,
            "mape": 9.12043960232129,
            "max_error": 2457.4425885676537
          },
          "cv_rmse": 1807.677847760359,
          "predictions": [
            6701.37,
            18831.82,
            14609.24,
            1990.89,
            10501.03,
            14527.91,
            6218.01,
            6626.79,
            16038.6,
            7938.56,
            20990.75,
            29294.48,
            12075.55,
            13326.42,
            5089.71,
            13414.61,
            11412.77,
            18359.57,
            9340.94,
            6690.64,
            9625.01,
            14143.92,
            11339.11,
            14237.73,
            18374.68,
            7778.87,
            7348.81,
            14699.25,
            7501.8,
            6218.76,
            9803.17,
            11511.85,
            18992.15,
            10205.57,
            6104.56,
            30826.74,
            11185.19,
            16057.48,
            7017.09,
            34611.48,
            5378.9
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4241.477037458682,
              "r2": 0.7676185256912159,
              "train_rmse": 3596.793312480034,
              "train_r2": 0.7845602151238209
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3206.2950436254696,
              "r2": 0.8672072912901412,
              "train_rmse": 1865.291334886236,
              "train_r2": 0.9420586929205567
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 2868.3233856313914,
              "r2": 0.8937268655682926,
              "train_rmse": 1595.3778184763805,
              "train_r2": 0.9576140382776474
            },
            {
              "k": 4,
              "added": "symboling",
              "rmse": 2679.4086825777617,
              "r2": 0.9072646782522589,
              "train_rmse": 1513.857265250381,
              "train_r2": 0.9618350408847928
            },
            {
              "k": 5,
              "added": "drivewheel",
              "rmse": 2597.980609125107,
              "r2": 0.912815541826204,
              "train_rmse": 1414.3069853082275,
              "train_r2": 0.9666894107413426
            },
            {
              "k": 6,
              "added": "fueltype",
              "rmse": 2613.577582195439,
              "r2": 0.9117655759710394,
              "train_rmse": 1390.124666975625,
              "train_r2": 0.9678187846145678
            },
            {
              "k": 7,
              "added": "compressionratio",
              "rmse": 2609.519640420377,
              "r2": 0.9120393556333948,
              "train_rmse": 1358.288603877691,
              "train_r2": 0.9692759080269155
            },
            {
              "k": 8,
              "added": "boreratio",
              "rmse": 2644.2152769325057,
              "r2": 0.9096847928354342,
              "train_rmse": 1285.0111332207655,
              "train_r2": 0.9725015177950197
            },
            {
              "k": 9,
              "added": "fuelsystem",
              "rmse": 2565.6227481757123,
              "r2": 0.9149737828397354,
              "train_rmse": 1301.8801171693258,
              "train_r2": 0.9717748062838576
            },
            {
              "k": 10,
              "added": "carbody",
              "rmse": 2518.5054458018726,
              "r2": 0.9180680953458272,
              "train_rmse": 1292.8986672813046,
              "train_r2": 0.9721629045764262
            },
            {
              "k": 11,
              "added": "cylindernumber",
              "rmse": 2517.3995581384715,
              "r2": 0.9181400329226626,
              "train_rmse": 1295.2675393079492,
              "train_r2": 0.9720608038799825
            },
            {
              "k": 12,
              "added": "peakrpm",
              "rmse": 2579.376557582979,
              "r2": 0.9140597209866987,
              "train_rmse": 1341.1272831537108,
              "train_r2": 0.9700473716454111
            },
            {
              "k": 13,
              "added": "carwidth",
              "rmse": 2710.672734712059,
              "r2": 0.905087931756969,
              "train_rmse": 1208.2393840668342,
              "train_r2": 0.9756891066230988
            },
            {
              "k": 14,
              "added": "wheelbase",
              "rmse": 2810.4408466285895,
              "r2": 0.897972754934699,
              "train_rmse": 1220.3228385718,
              "train_r2": 0.975200414556281
            },
            {
              "k": 15,
              "added": "doornumber",
              "rmse": 2952.2546589093495,
              "r2": 0.8874164611820525,
              "train_rmse": 1258.563388931733,
              "train_r2": 0.9736218015697734
            },
            {
              "k": 16,
              "added": "aspiration",
              "rmse": 3091.5595425164074,
              "r2": 0.8765410744652568,
              "train_rmse": 1246.8151331219153,
              "train_r2": 0.9741119658808378
            },
            {
              "k": 17,
              "added": "citympg",
              "rmse": 3088.019992352076,
              "r2": 0.8768236107697335,
              "train_rmse": 1223.6193078498854,
              "train_r2": 0.9750662508966383
            },
            {
              "k": 18,
              "added": "highwaympg",
              "rmse": 3081.596857578099,
              "r2": 0.877335495873101,
              "train_rmse": 1226.2452656171702,
              "train_r2": 0.9749591175288621
            },
            {
              "k": 19,
              "added": "horsepower",
              "rmse": 3074.6484235222483,
              "r2": 0.8778880440082716,
              "train_rmse": 1203.4306386793912,
              "train_r2": 0.975882234341789
            },
            {
              "k": 20,
              "added": "enginelocation",
              "rmse": 3035.3038543366074,
              "r2": 0.8809932461339934,
              "train_rmse": 1203.567841987158,
              "train_r2": 0.9758767346881325
            },
            {
              "k": 21,
              "added": "carheight",
              "rmse": 3049.5186925175576,
              "r2": 0.8798759788038113,
              "train_rmse": 1206.4914809241757,
              "train_r2": 0.9757593945993364
            },
            {
              "k": 22,
              "added": "stroke",
              "rmse": 3078.5136348521305,
              "r2": 0.8775808315243884,
              "train_rmse": 1205.5914662289306,
              "train_r2": 0.9757955469700338
            },
            {
              "k": 23,
              "added": "curbweight",
              "rmse": 3094.914808847159,
              "r2": 0.8762729493612883,
              "train_rmse": 1158.2777784086472,
              "train_r2": 0.9776580851878728
            },
            {
              "k": 24,
              "added": "carlength",
              "rmse": 3083.4085847115352,
              "r2": 0.8771912200650667,
              "train_rmse": 1158.5282373091654,
              "train_r2": 0.9776484219852852
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "C": 10,
            "coef0": 1,
            "degree": 2,
            "epsilon": 0.2
          },
          "converged": true,
          "test": {
            "mse": 8501975.18868654,
            "rmse": 2915.8146698112587,
            "mae": 1768.805204722675,
            "r2": 0.8901785696985978,
            "adj_r2": 0.7254464242464944,
            "mape": 12.96262949558078,
            "max_error": 11628.148305521936
          },
          "train": {
            "mse": 1327193.9188179243,
            "rmse": 1152.0390266036668,
            "mae": 988.5633370689842,
            "r2": 0.9778911608339813,
            "adj_r2": 0.9740738073089134,
            "mape": 8.35981703393577,
            "max_error": 2598.520040108313
          },
          "cv_rmse": 1768.952056864326,
          "predictions": [
            6416.66,
            16444.67,
            13914.27,
            3856.14,
            10251.4,
            10383.2,
            6079.35,
            7588.59,
            16621.18,
            7709.08,
            20653.3,
            27684.76,
            12921.09,
            13490.12,
            5718.2,
            11902.54,
            11188.52,
            18322.33,
            8935.7,
            6958.97,
            10511.19,
            14473.12,
            10997.4,
            12345.86,
            17217.78,
            7634.97,
            7369.03,
            14554.83,
            7504.35,
            6455.96,
            9284.11,
            11246.76,
            18783.0,
            9546.62,
            6746.41,
            29686.85,
            11750.88,
            16354.92,
            6209.82,
            35375.17,
            5642.63
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4199.505614777373,
              "r2": 0.7721948201447187,
              "train_rmse": 3826.360143861218,
              "train_r2": 0.756104804257163
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3141.0911705596786,
              "r2": 0.8725533728485302,
              "train_rmse": 2095.2080919652217,
              "train_r2": 0.9268716317814018
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 2728.1679561583887,
              "r2": 0.9038588152694046,
              "train_rmse": 1869.2542330905426,
              "train_r2": 0.9417939265630192
            },
            {
              "k": 4,
              "added": "fuelsystem",
              "rmse": 2495.033243741039,
              "r2": 0.9195881719273555,
              "train_rmse": 1727.162878662571,
              "train_r2": 0.95030666455349
            },
            {
              "k": 5,
              "added": "drivewheel",
              "rmse": 2426.999248162906,
              "r2": 0.9239136858688476,
              "train_rmse": 1677.2760791860057,
              "train_r2": 0.9531358587024031
            },
            {
              "k": 6,
              "added": "symboling",
              "rmse": 2354.1939959128167,
              "r2": 0.928410099652512,
              "train_rmse": 1633.614638590132,
              "train_r2": 0.9555439584078258
            },
            {
              "k": 7,
              "added": "aspiration",
              "rmse": 2337.6411549277213,
              "r2": 0.9294132881641344,
              "train_rmse": 1447.8520257985535,
              "train_r2": 0.965079543412464
            },
            {
              "k": 8,
              "added": "carlength",
              "rmse": 2331.2370744145287,
              "r2": 0.9297995097944671,
              "train_rmse": 1327.8665498945359,
              "train_r2": 0.9706275333853821
            },
            {
              "k": 9,
              "added": "peakrpm",
              "rmse": 2279.950223663539,
              "r2": 0.9328543328340971,
              "train_rmse": 1330.7267680005527,
              "train_r2": 0.9705008608049317
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 2264.900912963787,
              "r2": 0.9337378266900458,
              "train_rmse": 1327.0281428149558,
              "train_r2": 0.9706646128789118
            },
            {
              "k": 11,
              "added": "fueltype",
              "rmse": 2259.1217766172995,
              "r2": 0.9340755452880023,
              "train_rmse": 1326.1545768200106,
              "train_r2": 0.9707032224020156
            },
            {
              "k": 12,
              "added": "cylindernumber",
              "rmse": 2275.328973360538,
              "r2": 0.9331262532118174,
              "train_rmse": 1325.4692627095988,
              "train_r2": 0.9707334938465755
            },
            {
              "k": 13,
              "added": "compressionratio",
              "rmse": 2291.2714438365483,
              "r2": 0.9321858461195855,
              "train_rmse": 1318.0223825485498,
              "train_r2": 0.9710614258969599
            },
            {
              "k": 14,
              "added": "stroke",
              "rmse": 2330.6248551561525,
              "r2": 0.9298363764427922,
              "train_rmse": 1323.1406839652766,
              "train_r2": 0.9708362340666756
            },
            {
              "k": 15,
              "added": "boreratio",
              "rmse": 2371.31842419788,
              "r2": 0.9273648205873807,
              "train_rmse": 1323.4008296165528,
              "train_r2": 0.9708247650327235
            },
            {
              "k": 16,
              "added": "highwaympg",
              "rmse": 2406.215366308012,
              "r2": 0.9252112535126032,
              "train_rmse": 1318.0225871921477,
              "train_r2": 0.9710614169106263
            },
            {
              "k": 17,
              "added": "horsepower",
              "rmse": 2436.1494160531547,
              "r2": 0.9233388896917256,
              "train_rmse": 1313.4309678727016,
              "train_r2": 0.9712626934426433
            },
            {
              "k": 18,
              "added": "citympg",
              "rmse": 2485.0079199750307,
              "r2": 0.9202330811710971,
              "train_rmse": 1324.9843235781643,
              "train_r2": 0.9707549049471244
            },
            {
              "k": 19,
              "added": "wheelbase",
              "rmse": 2525.771843340015,
              "r2": 0.9175946330838808,
              "train_rmse": 1347.973912031641,
              "train_r2": 0.969731246847353
            },
            {
              "k": 20,
              "added": "doornumber",
              "rmse": 2585.3096526085824,
              "r2": 0.913663905751183,
              "train_rmse": 1337.9659675832613,
              "train_r2": 0.9701790351358114
            },
            {
              "k": 21,
              "added": "curbweight",
              "rmse": 2704.653060367667,
              "r2": 0.9055090119847629,
              "train_rmse": 1221.1218757162544,
              "train_r2": 0.9751601150398475
            },
            {
              "k": 22,
              "added": "enginelocation",
              "rmse": 2452.166343051259,
              "r2": 0.9223275298389082,
              "train_rmse": 1218.9162341424317,
              "train_r2": 0.9752497676846146
            },
            {
              "k": 23,
              "added": "carwidth",
              "rmse": 2484.5355303869346,
              "r2": 0.9202634050023578,
              "train_rmse": 1208.9119696387916,
              "train_r2": 0.9756543758798906
            },
            {
              "k": 24,
              "added": "carbody",
              "rmse": 2915.8146698112523,
              "r2": 0.8901785696985982,
              "train_rmse": 1152.0390266036668,
              "train_r2": 0.9778911608339813
            }
          ]
        }
      }
    },
    {
      "key": "svr_rbf",
      "name": "RBF 核 SVR",
      "en": "SVR (Gaussian RBF Kernel)",
      "module": "sklearn.svm.SVR(kernel='rbf')",
      "desc": "高斯 RBF 核 K(a,b)=exp(−γ‖a−b‖²)，以樣本間的相似度當特徵；γ 越大曲線越彎、越容易過擬合。",
      "grid": {
        "gamma": [
          0.001,
          0.005,
          0.01,
          0.05,
          0.1
        ],
        "C": [
          0.1,
          1,
          10,
          100
        ],
        "epsilon": [
          0.01,
          0.05,
          0.1,
          0.2
        ]
      },
      "runs": {
        "40": {
          "n_train": 40,
          "best_params": {
            "C": 10,
            "epsilon": 0.1,
            "gamma": 0.001
          },
          "converged": true,
          "test": {
            "mse": 26717785.430717718,
            "rmse": 5168.9249782442885,
            "mae": 2901.6553137939172,
            "r2": 0.6548819132768269,
            "adj_r2": 0.1372047831920672,
            "mape": 18.860991371160566,
            "max_error": 21866.921399666342
          },
          "train": {
            "mse": 2048513.5681259434,
            "rmse": 1431.262927671203,
            "mae": 855.3487976455954,
            "r2": 0.934579345601139,
            "adj_r2": 0.8299062985629613,
            "mape": 6.7991259160745585,
            "max_error": 6762.12596281751
          },
          "cv_rmse": 2361.9846100347313,
          "predictions": [
            6659.38,
            15954.84,
            16236.3,
            2289.9,
            9477.43,
            13075.42,
            6140.31,
            7573.28,
            17127.41,
            8327.07,
            14463.69,
            21762.34,
            11286.47,
            11879.42,
            6402.96,
            12917.08,
            11748.61,
            18672.9,
            10166.26,
            6346.58,
            12232.67,
            12395.86,
            12131.16,
            13074.22,
            16867.7,
            6196.39,
            7377.39,
            13045.0,
            7424.92,
            7416.4,
            9186.09,
            10363.92,
            15025.17,
            10686.32,
            7272.92,
            19448.08,
            8625.54,
            17075.43,
            6931.8,
            28617.23,
            6629.61
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 7006.304183542419,
              "r2": 0.3659182705102464,
              "train_rmse": 4391.018809497067,
              "train_r2": 0.3842468614476027
            },
            {
              "k": 2,
              "added": "horsepower",
              "rmse": 5848.115117373921,
              "r2": 0.5582270826031337,
              "train_rmse": 3497.281717610878,
              "train_r2": 0.6093954711630316
            },
            {
              "k": 3,
              "added": "brand",
              "rmse": 5460.96308585059,
              "r2": 0.614782734426338,
              "train_rmse": 2411.1840225524206,
              "train_r2": 0.814332130681769
            },
            {
              "k": 4,
              "added": "drivewheel",
              "rmse": 5190.712363483446,
              "r2": 0.6519663872189569,
              "train_rmse": 2350.359802343628,
              "train_r2": 0.823581249847431
            },
            {
              "k": 5,
              "added": "cylindernumber",
              "rmse": 4942.1505621693705,
              "r2": 0.6845001141871028,
              "train_rmse": 2202.056572569794,
              "train_r2": 0.8451422362315991
            },
            {
              "k": 6,
              "added": "curbweight",
              "rmse": 4883.901478320087,
              "r2": 0.6918933646881299,
              "train_rmse": 1956.6024906503296,
              "train_r2": 0.8777408862535211
            },
            {
              "k": 7,
              "added": "boreratio",
              "rmse": 4866.778318555418,
              "r2": 0.6940500464516512,
              "train_rmse": 1960.903948828394,
              "train_r2": 0.877202738585119
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 4854.595296479196,
              "r2": 0.6955799002459004,
              "train_rmse": 1938.110808518028,
              "train_r2": 0.8800408868687113
            },
            {
              "k": 9,
              "added": "peakrpm",
              "rmse": 4849.118354328272,
              "r2": 0.6962664047461776,
              "train_rmse": 1934.055477131945,
              "train_r2": 0.8805423700674875
            },
            {
              "k": 10,
              "added": "stroke",
              "rmse": 4846.9338635274235,
              "r2": 0.6965400024374261,
              "train_rmse": 1933.5142351104757,
              "train_r2": 0.8806092207271574
            },
            {
              "k": 11,
              "added": "compressionratio",
              "rmse": 4844.362356840422,
              "r2": 0.69686191415749,
              "train_rmse": 1931.09036945977,
              "train_r2": 0.8809083711702447
            },
            {
              "k": 12,
              "added": "enginelocation",
              "rmse": 4844.362356840423,
              "r2": 0.6968619141574899,
              "train_rmse": 1931.090369459774,
              "train_r2": 0.8809083711702442
            },
            {
              "k": 13,
              "added": "carheight",
              "rmse": 4863.585277250445,
              "r2": 0.6944513757519091,
              "train_rmse": 1942.9182103429275,
              "train_r2": 0.8794450417947677
            },
            {
              "k": 14,
              "added": "wheelbase",
              "rmse": 4861.126066781483,
              "r2": 0.6947602912381715,
              "train_rmse": 1850.4183152174614,
              "train_r2": 0.8906507330496536
            },
            {
              "k": 15,
              "added": "enginetype",
              "rmse": 4873.329104352599,
              "r2": 0.6932258620178411,
              "train_rmse": 1777.543287281914,
              "train_r2": 0.8990941348240173
            },
            {
              "k": 16,
              "added": "carwidth",
              "rmse": 4872.218083906586,
              "r2": 0.6933657226678689,
              "train_rmse": 1569.6973518183552,
              "train_r2": 0.9213121117282604
            },
            {
              "k": 17,
              "added": "doornumber",
              "rmse": 4880.278609357859,
              "r2": 0.6923503009971168,
              "train_rmse": 1582.953708569518,
              "train_r2": 0.9199774348787759
            },
            {
              "k": 18,
              "added": "carlength",
              "rmse": 4890.167566532398,
              "r2": 0.6911022505071646,
              "train_rmse": 1557.0372362059634,
              "train_r2": 0.9225762795418501
            },
            {
              "k": 19,
              "added": "symboling",
              "rmse": 4887.382365674108,
              "r2": 0.6914540164787051,
              "train_rmse": 1562.8350062107497,
              "train_r2": 0.921998617498028
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 4904.00739510288,
              "r2": 0.6893513324121892,
              "train_rmse": 1579.8455227390366,
              "train_r2": 0.9202913806517882
            },
            {
              "k": 21,
              "added": "highwaympg",
              "rmse": 4923.172788651424,
              "r2": 0.686918490309832,
              "train_rmse": 1562.928351158726,
              "train_r2": 0.921989299492732
            },
            {
              "k": 22,
              "added": "carbody",
              "rmse": 4986.142583417023,
              "r2": 0.6788583390759562,
              "train_rmse": 1550.8278655128377,
              "train_r2": 0.9231925704865295
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 5078.223486516014,
              "r2": 0.6668875368047036,
              "train_rmse": 1535.7512931663255,
              "train_r2": 0.9246786980003554
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 5168.924978244283,
              "r2": 0.6548819132768277,
              "train_rmse": 1431.262927671203,
              "train_r2": 0.934579345601139
            }
          ]
        },
        "80": {
          "n_train": 80,
          "best_params": {
            "C": 10,
            "epsilon": 0.1,
            "gamma": 0.001
          },
          "converged": true,
          "test": {
            "mse": 13448598.726364125,
            "rmse": 3667.233115901432,
            "mae": 2359.836552336005,
            "r2": 0.8262822091454378,
            "adj_r2": 0.5657055228635945,
            "mape": 17.76150161956825,
            "max_error": 15541.679458991683
          },
          "train": {
            "mse": 1201952.6510428493,
            "rmse": 1096.3360119246513,
            "mae": 820.9145617777125,
            "r2": 0.9791458245173585,
            "adj_r2": 0.9700458206703877,
            "mape": 7.204971623857976,
            "max_error": 4429.044692134736
          },
          "cv_rmse": 3035.7408159495526,
          "predictions": [
            5671.96,
            18017.43,
            16054.22,
            2214.45,
            9284.97,
            14264.66,
            4830.64,
            8367.8,
            16401.17,
            8388.34,
            20840.56,
            26858.66,
            11133.67,
            13153.52,
            4727.75,
            12134.15,
            11952.16,
            19963.06,
            10687.92,
            6982.92,
            11037.6,
            12536.64,
            11426.87,
            12368.77,
            17428.54,
            5192.37,
            8064.38,
            13058.44,
            8233.8,
            6845.28,
            8290.14,
            10355.77,
            18653.86,
            12424.93,
            7535.58,
            25773.32,
            9176.2,
            16640.65,
            6051.63,
            35314.45,
            3997.54
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 5490.480288238377,
              "r2": 0.6106071831871074,
              "train_rmse": 4171.17932506401,
              "train_r2": 0.6981276147078218
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3903.1509935440276,
              "r2": 0.8032122922305434,
              "train_rmse": 2019.1759200658394,
              "train_r2": 0.9292618038844577
            },
            {
              "k": 3,
              "added": "curbweight",
              "rmse": 3481.406992868682,
              "r2": 0.8434414259682774,
              "train_rmse": 1495.8957928320817,
              "train_r2": 0.9611752788227832
            },
            {
              "k": 4,
              "added": "wheelbase",
              "rmse": 3405.620429405239,
              "r2": 0.8501834654131533,
              "train_rmse": 1504.8470071780123,
              "train_r2": 0.9607092461197521
            },
            {
              "k": 5,
              "added": "cylindernumber",
              "rmse": 3379.6404391350734,
              "r2": 0.8524605166125816,
              "train_rmse": 1572.4879205965558,
              "train_r2": 0.9570977272047835
            },
            {
              "k": 6,
              "added": "enginetype",
              "rmse": 3349.993625009797,
              "r2": 0.8550376490793171,
              "train_rmse": 1418.0522902879932,
              "train_r2": 0.9651108687691622
            },
            {
              "k": 7,
              "added": "carbody",
              "rmse": 3281.6532823108437,
              "r2": 0.8608918255442447,
              "train_rmse": 1388.6445805700937,
              "train_r2": 0.9665429326041203
            },
            {
              "k": 8,
              "added": "horsepower",
              "rmse": 3243.8370149095986,
              "r2": 0.8640793907006381,
              "train_rmse": 1336.3402622644787,
              "train_r2": 0.9690158368553423
            },
            {
              "k": 9,
              "added": "peakrpm",
              "rmse": 3232.0052327008266,
              "r2": 0.8650691137624255,
              "train_rmse": 1302.3636609078296,
              "train_r2": 0.9705713592267234
            },
            {
              "k": 10,
              "added": "carheight",
              "rmse": 3231.4470682964943,
              "r2": 0.8651157146241344,
              "train_rmse": 1292.9270009014285,
              "train_r2": 0.9709962819696474
            },
            {
              "k": 11,
              "added": "compressionratio",
              "rmse": 3236.157400364214,
              "r2": 0.8647221987648295,
              "train_rmse": 1295.5568364464777,
              "train_r2": 0.9708781738616181
            },
            {
              "k": 12,
              "added": "fueltype",
              "rmse": 3224.963811091405,
              "r2": 0.8656564087786265,
              "train_rmse": 1287.5129625446384,
              "train_r2": 0.9712386753479034
            },
            {
              "k": 13,
              "added": "enginelocation",
              "rmse": 3228.0246696970953,
              "r2": 0.8654012729678311,
              "train_rmse": 1250.2548056690164,
              "train_r2": 0.9728791854465646
            },
            {
              "k": 14,
              "added": "boreratio",
              "rmse": 3214.1038335237977,
              "r2": 0.8665596820891086,
              "train_rmse": 1263.1840103900229,
              "train_r2": 0.9723153585441681
            },
            {
              "k": 15,
              "added": "carwidth",
              "rmse": 3220.1219068968935,
              "r2": 0.8660595081789153,
              "train_rmse": 1234.3017722597583,
              "train_r2": 0.9735668835547099
            },
            {
              "k": 16,
              "added": "stroke",
              "rmse": 3230.534833049698,
              "r2": 0.8651918593536196,
              "train_rmse": 1195.5780563969215,
              "train_r2": 0.9751994372888624
            },
            {
              "k": 17,
              "added": "symboling",
              "rmse": 3244.796586210929,
              "r2": 0.8639989644608683,
              "train_rmse": 1193.091098557845,
              "train_r2": 0.9753025067696641
            },
            {
              "k": 18,
              "added": "doornumber",
              "rmse": 3290.639887666671,
              "r2": 0.8601289040331105,
              "train_rmse": 1164.6271045911685,
              "train_r2": 0.9764668831826122
            },
            {
              "k": 19,
              "added": "drivewheel",
              "rmse": 3329.2353417775694,
              "r2": 0.8568286055367048,
              "train_rmse": 1171.215401930725,
              "train_r2": 0.9761998763268798
            },
            {
              "k": 20,
              "added": "aspiration",
              "rmse": 3366.493441753518,
              "r2": 0.8536061582638346,
              "train_rmse": 1095.5275893041792,
              "train_r2": 0.9791765683244016
            },
            {
              "k": 21,
              "added": "citympg",
              "rmse": 3407.852925048064,
              "r2": 0.8499869817509709,
              "train_rmse": 1093.3008487068378,
              "train_r2": 0.9792611326157331
            },
            {
              "k": 22,
              "added": "highwaympg",
              "rmse": 3448.205840957894,
              "r2": 0.8464132930731405,
              "train_rmse": 1108.3085222932193,
              "train_r2": 0.9786878624978568
            },
            {
              "k": 23,
              "added": "carlength",
              "rmse": 3470.591629619737,
              "r2": 0.8444126469367527,
              "train_rmse": 1108.7700518374438,
              "train_r2": 0.9786701089049982
            },
            {
              "k": 24,
              "added": "fuelsystem",
              "rmse": 3667.23311590143,
              "r2": 0.8262822091454379,
              "train_rmse": 1096.3360119246518,
              "train_r2": 0.9791458245173585
            }
          ]
        },
        "120": {
          "n_train": 120,
          "best_params": {
            "C": 100,
            "epsilon": 0.05,
            "gamma": 0.001
          },
          "converged": true,
          "test": {
            "mse": 9516268.112640081,
            "rmse": 3084.8449090092163,
            "mae": 2054.7118464187874,
            "r2": 0.8770767789757318,
            "adj_r2": 0.6926919474393294,
            "mape": 16.31154943212777,
            "max_error": 11443.432838303059
          },
          "train": {
            "mse": 436799.59016587323,
            "rmse": 660.9081556206378,
            "mae": 484.577087333181,
            "r2": 0.9927259352128688,
            "adj_r2": 0.9908882767403304,
            "mape": 4.329271811450449,
            "max_error": 3103.620852516504
          },
          "cv_rmse": 2053.33119827927,
          "predictions": [
            6030.28,
            18522.6,
            15067.33,
            2809.81,
            9456.02,
            14546.4,
            5831.76,
            6460.96,
            16421.32,
            7239.52,
            19862.17,
            30725.95,
            13243.93,
            15684.71,
            4220.16,
            13154.79,
            10816.22,
            18350.95,
            8813.19,
            6953.45,
            11716.63,
            12595.62,
            10973.95,
            13742.96,
            17205.27,
            6493.28,
            7646.36,
            12691.35,
            7626.72,
            6718.21,
            7973.04,
            10338.59,
            20647.72,
            10186.35,
            7357.23,
            29871.57,
            12302.43,
            15930.13,
            5372.85,
            35351.22,
            3819.38
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4208.648658304205,
              "r2": 0.7712017984854145,
              "train_rmse": 3666.909173928281,
              "train_r2": 0.7760787815626033
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3324.2776203728354,
              "r2": 0.8572546946009109,
              "train_rmse": 2129.3931484018426,
              "train_r2": 0.924489621486553
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3028.676339849649,
              "r2": 0.8815123756501384,
              "train_rmse": 1712.7786476386132,
              "train_r2": 0.9511463042961744
            },
            {
              "k": 4,
              "added": "peakrpm",
              "rmse": 2984.9409536115204,
              "r2": 0.8849096921999944,
              "train_rmse": 1667.8825808690985,
              "train_r2": 0.9536738841824616
            },
            {
              "k": 5,
              "added": "boreratio",
              "rmse": 2943.390127261401,
              "r2": 0.888091539821661,
              "train_rmse": 1637.5197744953034,
              "train_r2": 0.9553452102422997
            },
            {
              "k": 6,
              "added": "aspiration",
              "rmse": 2840.2920148843455,
              "r2": 0.8957938746400044,
              "train_rmse": 1410.8693732520605,
              "train_r2": 0.9668511432674167
            },
            {
              "k": 7,
              "added": "symboling",
              "rmse": 2800.9796980896926,
              "r2": 0.8986585335544505,
              "train_rmse": 1408.2712508898535,
              "train_r2": 0.9669731183956567
            },
            {
              "k": 8,
              "added": "drivewheel",
              "rmse": 2786.597435560163,
              "r2": 0.8996965829161824,
              "train_rmse": 1291.495649176892,
              "train_r2": 0.97222328789744
            },
            {
              "k": 9,
              "added": "carheight",
              "rmse": 2778.9473928093275,
              "r2": 0.9002465526751127,
              "train_rmse": 1280.4159633937034,
              "train_r2": 0.9726978340165711
            },
            {
              "k": 10,
              "added": "compressionratio",
              "rmse": 2782.2639122134037,
              "r2": 0.9000083101947528,
              "train_rmse": 1276.6722735719677,
              "train_r2": 0.9728572531762953
            },
            {
              "k": 11,
              "added": "fueltype",
              "rmse": 2783.5650185290892,
              "r2": 0.8999147674947329,
              "train_rmse": 1271.9191752651932,
              "train_r2": 0.9730589838602494
            },
            {
              "k": 12,
              "added": "highwaympg",
              "rmse": 2810.818205480869,
              "r2": 0.8979453546292212,
              "train_rmse": 1238.1898178766141,
              "train_r2": 0.9744689074906107
            },
            {
              "k": 13,
              "added": "horsepower",
              "rmse": 2826.699912530141,
              "r2": 0.8967888366362378,
              "train_rmse": 1213.5036389233344,
              "train_r2": 0.9754768017776174
            },
            {
              "k": 14,
              "added": "enginelocation",
              "rmse": 2728.338335174284,
              "r2": 0.9038468065131999,
              "train_rmse": 1220.184796457732,
              "train_r2": 0.9752060248644205
            },
            {
              "k": 15,
              "added": "carwidth",
              "rmse": 2571.84471932831,
              "r2": 0.9145608833555142,
              "train_rmse": 1051.9458217826757,
              "train_r2": 0.9815718521238163
            },
            {
              "k": 16,
              "added": "curbweight",
              "rmse": 2497.0531677477625,
              "r2": 0.9194579199312947,
              "train_rmse": 955.596982046863,
              "train_r2": 0.9847929672375135
            },
            {
              "k": 17,
              "added": "stroke",
              "rmse": 2490.7473140562292,
              "r2": 0.9198641950494104,
              "train_rmse": 953.034507932887,
              "train_r2": 0.9848744145042094
            },
            {
              "k": 18,
              "added": "cylindernumber",
              "rmse": 2496.6978483406233,
              "r2": 0.9194808398501747,
              "train_rmse": 935.9473397314049,
              "train_r2": 0.9854119322684671
            },
            {
              "k": 19,
              "added": "carlength",
              "rmse": 2515.5692139239422,
              "r2": 0.9182590267049251,
              "train_rmse": 930.6717894700543,
              "train_r2": 0.9855759226664349
            },
            {
              "k": 20,
              "added": "citympg",
              "rmse": 2559.795202244309,
              "r2": 0.9153596006334113,
              "train_rmse": 911.006690559123,
              "train_r2": 0.9861790442785694
            },
            {
              "k": 21,
              "added": "wheelbase",
              "rmse": 2586.740119451541,
              "r2": 0.9135683387950646,
              "train_rmse": 883.3267131701591,
              "train_r2": 0.9870061553149158
            },
            {
              "k": 22,
              "added": "carbody",
              "rmse": 2690.2473507724444,
              "r2": 0.906512900186207,
              "train_rmse": 715.216144531724,
              "train_r2": 0.9914813738131965
            },
            {
              "k": 23,
              "added": "fuelsystem",
              "rmse": 2775.723290624748,
              "r2": 0.9004778839634391,
              "train_rmse": 688.8575317624352,
              "train_r2": 0.9920976954149888
            },
            {
              "k": 24,
              "added": "doornumber",
              "rmse": 3084.8449090091794,
              "r2": 0.8770767789757348,
              "train_rmse": 660.9081556206291,
              "train_r2": 0.992725935212869
            }
          ]
        },
        "164": {
          "n_train": 164,
          "best_params": {
            "C": 10,
            "epsilon": 0.1,
            "gamma": 0.001
          },
          "converged": true,
          "test": {
            "mse": 10469453.233037157,
            "rmse": 3235.653447611032,
            "mae": 1829.864126650152,
            "r2": 0.8647643279345529,
            "adj_r2": 0.6619108198363823,
            "mape": 13.131755108030074,
            "max_error": 14344.510584548843
          },
          "train": {
            "mse": 1705709.757141738,
            "rmse": 1306.028237497849,
            "mae": 960.343194539349,
            "r2": 0.971585717693656,
            "adj_r2": 0.9666796545616254,
            "mape": 7.751443953807066,
            "max_error": 6645.828129928679
          },
          "cv_rmse": 1864.4251523888838,
          "predictions": [
            6306.34,
            16537.77,
            14666.42,
            3328.01,
            9694.84,
            11840.59,
            5811.59,
            6686.18,
            16862.92,
            7275.74,
            20586.38,
            29629.69,
            12864.36,
            13035.41,
            5270.17,
            11808.92,
            10955.24,
            17943.41,
            8865.4,
            6722.91,
            10378.7,
            14025.47,
            11453.66,
            12134.54,
            17466.75,
            6385.2,
            7206.03,
            14112.88,
            7573.4,
            6415.51,
            8381.07,
            10176.25,
            20296.84,
            9912.52,
            7209.2,
            26970.49,
            12630.4,
            16835.44,
            5917.96,
            34790.34,
            4659.33
          ],
          "coef": null,
          "feature_curve": [
            {
              "k": 1,
              "added": "enginesize",
              "rmse": 4788.230207698065,
              "r2": 0.7038462019085154,
              "train_rmse": 4238.323166186883,
              "train_r2": 0.7007599675038216
            },
            {
              "k": 2,
              "added": "brand",
              "rmse": 3558.0727977296187,
              "r2": 0.8364701940950396,
              "train_rmse": 2335.336438308886,
              "train_r2": 0.9091488417094277
            },
            {
              "k": 3,
              "added": "enginetype",
              "rmse": 3328.7970744300083,
              "r2": 0.8568662978058071,
              "train_rmse": 2096.9136375481003,
              "train_r2": 0.9267525271160234
            },
            {
              "k": 4,
              "added": "cylindernumber",
              "rmse": 3246.6557557702627,
              "r2": 0.863843070915018,
              "train_rmse": 2048.303034671105,
              "train_r2": 0.9301092060329947
            },
            {
              "k": 5,
              "added": "symboling",
              "rmse": 3186.567441957746,
              "r2": 0.8688363506714951,
              "train_rmse": 2028.6000865672722,
              "train_r2": 0.9314473201799561
            },
            {
              "k": 6,
              "added": "enginelocation",
              "rmse": 3180.411903314448,
              "r2": 0.8693426026872308,
              "train_rmse": 2037.6470670636359,
              "train_r2": 0.9308345057492579
            },
            {
              "k": 7,
              "added": "horsepower",
              "rmse": 2999.1929629048063,
              "r2": 0.8838080396016419,
              "train_rmse": 1875.5600283276344,
              "train_r2": 0.9414005561393943
            },
            {
              "k": 8,
              "added": "fueltype",
              "rmse": 2967.3023024860468,
              "r2": 0.8862658596124026,
              "train_rmse": 1842.6501780961703,
              "train_r2": 0.9434389654851114
            },
            {
              "k": 9,
              "added": "drivewheel",
              "rmse": 2973.0030010405376,
              "r2": 0.8858284341039608,
              "train_rmse": 1812.0178325828874,
              "train_r2": 0.9453038834865005
            },
            {
              "k": 10,
              "added": "compressionratio",
              "rmse": 2972.5603333157906,
              "r2": 0.8858624309110181,
              "train_rmse": 1808.0767292789396,
              "train_r2": 0.9455415507091195
            },
            {
              "k": 11,
              "added": "carheight",
              "rmse": 2976.0196542303133,
              "r2": 0.8855966208466443,
              "train_rmse": 1802.3649783041249,
              "train_r2": 0.9458850779325776
            },
            {
              "k": 12,
              "added": "peakrpm",
              "rmse": 3008.3104559372637,
              "r2": 0.8831005228465065,
              "train_rmse": 1802.9910939840154,
              "train_r2": 0.9458474739103899
            },
            {
              "k": 13,
              "added": "boreratio",
              "rmse": 3029.93231998352,
              "r2": 0.8814140825724169,
              "train_rmse": 1821.7041353731129,
              "train_r2": 0.9447175545978875
            },
            {
              "k": 14,
              "added": "carwidth",
              "rmse": 3045.542822439755,
              "r2": 0.8801890027338459,
              "train_rmse": 1670.3111529048979,
              "train_r2": 0.9535242593846638
            },
            {
              "k": 15,
              "added": "wheelbase",
              "rmse": 3015.466931273669,
              "r2": 0.8825436765249598,
              "train_rmse": 1648.4636806900428,
              "train_r2": 0.9547321025359827
            },
            {
              "k": 16,
              "added": "stroke",
              "rmse": 3008.7319349239533,
              "r2": 0.8830677641765303,
              "train_rmse": 1644.7700486394658,
              "train_r2": 0.9549347344012067
            },
            {
              "k": 17,
              "added": "carbody",
              "rmse": 3018.363512712322,
              "r2": 0.8823179169869321,
              "train_rmse": 1487.5145355787092,
              "train_r2": 0.9631401134889356
            },
            {
              "k": 18,
              "added": "carlength",
              "rmse": 2998.8256275225663,
              "r2": 0.8838364997940636,
              "train_rmse": 1477.8638390725698,
              "train_r2": 0.9636168411279729
            },
            {
              "k": 19,
              "added": "curbweight",
              "rmse": 3027.7854175163134,
              "r2": 0.8815820745763673,
              "train_rmse": 1426.259012954947,
              "train_r2": 0.9661133715379568
            },
            {
              "k": 20,
              "added": "fuelsystem",
              "rmse": 3025.768364690338,
              "r2": 0.881739797544019,
              "train_rmse": 1414.9423255435754,
              "train_r2": 0.9666489867314181
            },
            {
              "k": 21,
              "added": "doornumber",
              "rmse": 3102.3656411546754,
              "r2": 0.8756765005169357,
              "train_rmse": 1397.3699885408835,
              "train_r2": 0.9674722232536924
            },
            {
              "k": 22,
              "added": "highwaympg",
              "rmse": 3145.4256247274398,
              "r2": 0.8722013978971145,
              "train_rmse": 1382.7056699699606,
              "train_r2": 0.9681513487872483
            },
            {
              "k": 23,
              "added": "citympg",
              "rmse": 3149.397783278935,
              "r2": 0.8718784165892298,
              "train_rmse": 1365.537059763786,
              "train_r2": 0.9689373474109775
            },
            {
              "k": 24,
              "added": "aspiration",
              "rmse": 3235.653447611028,
              "r2": 0.8647643279345532,
              "train_rmse": 1306.0282374978465,
              "train_r2": 0.9715857176936561
            }
          ]
        }
      }
    }
  ]
};
