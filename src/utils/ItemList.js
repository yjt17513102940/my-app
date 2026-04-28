import request from "./request";
// 获取数据
export const getItem = () => {
  return request({
    url: `/items/${id}`,
  });
};
