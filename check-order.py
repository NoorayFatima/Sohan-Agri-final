import os

# REPLACE THIS with the path to your Corn training data folder
dataset_path = r'D:\FYP\Crop_Disease_Training\potato\test'  # <-- UPDATE THIS PATH

def get_class_mapping(directory):
    # Keras sorts directories alphanumerically to assign indices
    class_names = sorted([d for d in os.listdir(directory) 
                         if os.path.isdir(os.path.join(directory, d))])
    
    print("\n--- OFFICIAL CLASS MAPPING ---")
    for index, name in enumerate(class_names):
        print(f"Index {index} : {name}")
    
    print("\n--- COPY THIS TO YOUR JAVASCRIPT ---")
    print(f"const classes = {class_names};")

if os.path.exists(dataset_path):
    get_class_mapping(dataset_path)
else:
    print(f"Error: Path '{dataset_path}' not found. Please update the path in the script.")