import os
import tensorflow as tf
import tensorflowjs as tfjs
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import GlobalAveragePooling2D
from tensorflow.keras.models import Model

OUT_DIR = "static/models/feature_vector"

base = MobileNetV2(
    weights="imagenet",
    include_top=False,
    input_shape=(224, 224, 3)
)

x = GlobalAveragePooling2D()(base.output)
model = Model(inputs=base.input, outputs=x)

os.makedirs(OUT_DIR, exist_ok=True)
tfjs.converters.save_keras_model(model, OUT_DIR)

print("Saved TFJS feature extractor to:", OUT_DIR)