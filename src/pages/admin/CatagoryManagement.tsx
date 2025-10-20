import React, { useState } from "react";
import { Table, Button, Input, Tag, Pagination, Layout, Menu } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { CategoryDTO } from "../../apis/core/catagory.api";

const { Header, Sider, Content } = Layout;

const CategoryManagement = () => {
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [filteredCategory, setFilteredCategory] = useState<CategoryDTO[]>([]);
  const [pageSize] = useState(8);
  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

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
            <Button type="primary" style={{ backgroundColor: "#4B00FF" }}>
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
            dataSource={data}
            pagination={false}
            bordered={false}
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
              total={70}
              pageSize={10}
              showSizeChanger={false}
            />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default CategoryManagement;
