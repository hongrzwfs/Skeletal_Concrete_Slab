import os
import re
import pandas as pd

# ==================== 1. 定义文件路径 ====================
file_volume = "/Users/rzwfs/my-projects/Skeletal_Concrete_Slab/data_base/A-S/model_volume.csv"
file_summary = "/Users/rzwfs/my-projects/Skeletal_Concrete_Slab/data_base/A-S/results_summary_SEI.csv"
output_file = "merged_concrete_slab_data.csv"

# ==================== 2. 数据处理与合并逻辑 ====================

print("正在读取模型体积数据...")
df_vol = pd.read_csv(file_volume)

# 确保 A, B, C, D 为浮点数类型，方便后续精确匹配
for col in ["A", "B", "C", "D"]:
    df_vol[col] = df_vol[col].astype(float)

print("正在读取并解析结果摘要数据...")
df_sum = pd.read_csv(file_summary)


# 定义从 FileName 提取 A, B, C, D 值的函数
def parse_filename(filename):
    pattern = r"A(-?\d+)_(\d+)_B_?(-?\d+)_(\d+)_C(-?\d+)_(\d+)_D(-?\d+)_(\d+)"
    match = re.search(pattern, filename)

    if match:
        g = match.groups()
        a_val = float(f"{g[0]}.{g[1]}")
        b_val = float(f"{g[2]}.{g[3]}")
        c_val = float(f"{g[4]}.{g[5]}")
        d_val = float(f"{g[6]}.{g[7]}")

        # 统一将解析出的 B 转为负数以适配体积表
        if b_val > 0:
            b_val = -b_val

        return pd.Series([a_val, b_val, c_val, d_val])
    else:
        return pd.Series([None, None, None, None])


# 从 FileName 中解析出 A, B, C, D 四列
df_sum[["A", "B", "C", "D"]] = df_sum["FileName"].apply(parse_filename)
df_sum = df_sum.dropna(subset=["A", "B", "C", "D"])

print("正在基于 A, B, C, D 参数合并表格...")
df_merged = pd.merge(df_vol, df_sum, on=["A", "B", "C", "D"], how="inner")

# ==================== 3. 筛选与去重逻辑 (新增) ====================

initial_count = len(df_merged)

# 过滤点①：剔除 SEI_J_Index 大于 10 的数据
df_merged = df_merged[df_merged["SEI_J_Index"] <= 10]
after_filter_count = len(df_merged)
print(f"-> 剔除 SEI_J_Index > 10 的数据: 过滤掉了 {initial_count - after_filter_count} 行")

# 过滤点②：对 ABCD 相同的重复组合进行清洗，只保留第一个出现的组合
df_merged = df_merged.drop_duplicates(subset=["A", "B", "C", "D"], keep="first")
after_dedup_count = len(df_merged)
print(
    f"-> 清洗 ABCD 重复组合: 去除了 {after_filter_count - after_dedup_count} 行重复数据"
)

# ==================== 4. 规范表头并保存 ====================
target_columns = [
    "A",
    "B",
    "C",
    "D",
    "Volume",
    "Height",
    "Max_Disp_mm",
    "ALLIE",
    "Phi_Comp",
    "Clean_Comp_MPa",
    "Clean_Tens_MPa",
    "Gamma_Allie",
    "Omega_Stiff",
    "SEI_J_Index",
]

# 检查合并后的数据是否包含所有需要的列
missing_cols = [col for col in target_columns if col not in df_merged.columns]
if missing_cols:
    for col in missing_cols:
        df_merged[col] = None

# 按照指定的表头顺序重新排序列
df_final = df_merged[target_columns]

# 保存文件
df_final.to_csv(output_file, index=False)
print(f"\n数据处理完成！最终成功保存至: {os.path.abspath(output_file)}")
print(f"最终有效数据行数: {len(df_final)} 行。")