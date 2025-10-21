/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Input,
  Tag,
  Pagination,
  Layout,
  message,
  Modal,
  Form,
  Upload,
} from "antd";
import { SearchOutlined, UploadOutlined } from "@ant-design/icons";
import { type CategoryDTO } from "../../apis/core/catagory.api";
import { Apis } from "../../apis";

const { Content } = Layout;

const CategoryManagement = () => {
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [filteredCategory, setFilteredCategory] = useState<CategoryDTO[]>([]);
  const [pageSize] = useState(8);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [form] = Form.useForm();
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  async function fetchCategories() {
    setLoading(true);
    try {
      const res = await Apis.category.getAllInfo();
      setCategories(res.data || []);
      setFilteredCategory(res.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      message.error("Failed to load categories!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const filtered = categories.filter((category) =>
      category.name.toLowerCase().includes(searchText.toLocaleLowerCase())
    );
    setFilteredCategory(filtered);
  }, [searchText, categories]);

  const toggleStatus = async (itemId: string, currentStatus: boolean) => {
    try {
      const updateCategoryItem = categories.map((u) =>
        u.id == itemId ? { ...u, status: !currentStatus } : u
      );

      setCategories(updateCategoryItem);
      setFilteredCategory(updateCategoryItem);
    } catch (err) {
      console.log("Failed to update item status: ", err);
    }
  };

  const addNewCategoryItem = async () => {
    setIsEditMode(false);
    setSelectedCategory(null);
    form.resetFields();
    setUploadedImage(null);
    setIsModalOpen(true);
  };

  const updateCategoryItem = async (category: any) => {
    setIsEditMode(true);
    setSelectedCategory(category);
    form.setFieldsValue({
      name: category.name,
    });
    setUploadedImage(category.image);
    setIsModalOpen(true);
  };

  const handleUploadImage = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploaded = await Apis.cloudinary.upload(formData);
      setUploadedImage(uploaded.secure_url);
      message.success("Upload image successfully!");
    } catch (err) {
      message.error("Upload failed!");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveCategory = async () => {
    try {
      const values = await form.validateFields();
      const categoryData = {
        name: values.name,
        image: uploadedImage,
      };

      if (isEditMode && selectedCategory) {
        await Apis.category.update({
          ...selectedCategory,
          ...categoryData,
        });
        message.success("Category updated successfully");
      } else {
        await Apis.category.create(categoryData);
        message.success("Category added successfully");
      }

      setIsModalOpen(false);
      fetchCategories();
    } catch (err) {
      message.error("Save failed");
    }
  };

  const startIndex = (currentPage - 1) * pageSize;
  const currentCategories = filteredCategory.slice(
    startIndex,
    startIndex + pageSize
  );

  const columns = [
    {
      title: "STT",
      render: (_: any, __: any, index: number) => startIndex + index + 1,
    },
    {
      title: "Category Name",
      dataIndex: "name",
    },
    {
      title: "Image",
      render: (record: CategoryDTO) => (
        <img
          src={record.imgUrl}
          alt={record.name}
          style={{
            width: 60,
            height: 60,
            borderRadius: 8,
            objectFit: "cover",
          }}
        />
      ),
    },
    {
      title: "Status",
      render: (record: CategoryDTO) =>
        record.status ? (
          <Tag color="green">Active</Tag>
        ) : (
          <Tag color="red">Inactive</Tag>
        ),
    },
    {
      title: "Action",
      render: (record: CategoryDTO) => (
        <Button type="link" onClick={() => updateCategoryItem(record)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Main Content */}
      <Layout>
        <Content style={{ margin: "20px 40px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <Button
              type="primary"
              style={{ backgroundColor: "#4B00FF" }}
              onClick={addNewCategoryItem}
            >
              Add Category
            </Button>

            <Input
              placeholder="Search here..."
              prefix={<SearchOutlined />}
              style={{ width: 220 }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <Table
            columns={columns}
            dataSource={currentCategories}
            pagination={false}
            bordered={false}
            rowKey="id"
            loading={loading}
            style={{ background: "#fff", borderRadius: 8 }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: 20,
            }}
          >
            <Pagination
              current={currentPage}
              onChange={setCurrentPage}
              total={filteredCategory.length}
              pageSize={pageSize}
              showSizeChanger={false}
            />
          </div>

          {/* ✅ Modal thêm/sửa danh mục */}
          <Modal
            title={isEditMode ? "Update Category" : "Add New Category"}
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            onOk={handleSaveCategory}
            confirmLoading={uploading}
          >
            <Form form={form} layout="vertical">
              <Form.Item
                name="name"
                label="Category Name"
                rules={[
                  { required: true, message: "Please enter category name" },
                ]}
              >
                <Input placeholder="Enter category name" />
              </Form.Item>

              <Form.Item label="Image">
                <Upload
                  beforeUpload={(file) => {
                    handleUploadImage(file);
                    return false;
                  }}
                  showUploadList={false}
                >
                  <Button icon={<UploadOutlined />}>Upload Image</Button>
                </Upload>

                {uploadedImage && (
                  <img
                    src={uploadedImage}
                    alt="uploaded"
                    style={{
                      width: 100,
                      height: 100,
                      marginTop: 10,
                      borderRadius: 8,
                      objectFit: "cover",
                    }}
                  />
                )}
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
};

export default CategoryManagement;
