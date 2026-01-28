import React, { useState } from 'react';
import { Button, Modal } from 'antd';

const IntroAppInAdmin: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <Button onClick={showModal}>
                Giới thiệu về ứng dụng
            </Button>
            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                width={1200}
            >
                <div>
                    Ứng dụng được xây dựng nhằm hỗ trợ số hóa và tự động hóa công tác quản lý thông tin y tế trong các cơ sở khám chữa bệnh. Hệ thống cho phép quản trị viên và nhân viên y tế thực hiện các chức năng cốt lõi như thêm mới, chỉnh sửa, xóa và quản lý người dùng một cách linh hoạt và an toàn. Bên cạnh đó, ứng dụng còn hỗ trợ cập nhật và lưu trữ hồ sơ bệnh án điện tử, giúp giảm thiểu việc sử dụng giấy tờ truyền thống, nâng cao hiệu quả quản lý dữ liệu và hạn chế sai sót trong quá trình nhập liệu. Việc tích hợp công nghệ hiện đại vào quy trình y tế giúp hệ thống trở thành một giải pháp toàn diện, đáp ứng nhu cầu chuyển đổi số trong lĩnh vực chăm sóc sức khỏe.
                </div>
                <br></br>
                <hr></hr>
                <div>
                    Một trong những điểm nổi bật của ứng dụng là chức năng quản lý người dùng một cách chặt chẽ và khoa học. Hệ thống cho phép tạo mới tài khoản, chỉnh sửa thông tin, xóa hoặc vô hiệu hóa người dùng khi cần thiết. Đồng thời, cơ chế phân quyền được thiết kế rõ ràng giúp đảm bảo mỗi đối tượng sử dụng (bác sĩ, y tá, nhân viên tiếp nhận, quản trị viên) chỉ được truy cập vào những chức năng phù hợp với vai trò của mình. Điều này không chỉ tăng cường tính bảo mật cho dữ liệu y tế mà còn giúp quy trình làm việc diễn ra hiệu quả, minh bạch và dễ kiểm soát.
                </div>
                <br></br>
                <hr></hr>
                <div>
                    Ứng dụng cho phép lưu trữ và cập nhật hồ sơ bệnh án điện tử một cách đầy đủ và có hệ thống. Thông tin khám chữa bệnh của bệnh nhân như tiền sử bệnh, kết quả khám lâm sàng, chẩn đoán, đơn thuốc và quá trình điều trị đều được quản lý tập trung trong một hệ thống duy nhất. Việc cập nhật hồ sơ bệnh án được thực hiện nhanh chóng, giúp bác sĩ dễ dàng theo dõi tiến trình điều trị của bệnh nhân theo thời gian. Nhờ đó, hệ thống góp phần nâng cao chất lượng chăm sóc sức khỏe, hỗ trợ bác sĩ trong việc đưa ra quyết định điều trị chính xác và kịp thời.
                </div>
                <br></br>
                <hr></hr>
                <div>
                    Điểm khác biệt và mang tính đột phá của ứng dụng nằm ở việc tích hợp công nghệ nhận diện khuôn mặt để trích xuất thông tin khám chữa bệnh. Thông qua việc phân tích các đặc trưng khuôn mặt, hệ thống có thể xác định danh tính bệnh nhân và nhanh chóng truy xuất hồ sơ bệnh án tương ứng. Điều này giúp giảm thiểu tình trạng nhầm lẫn thông tin, rút ngắn thời gian tiếp nhận bệnh nhân và nâng cao độ chính xác trong quản lý dữ liệu y tế. Việc ứng dụng trí tuệ nhân tạo và thị giác máy tính trong nhận diện khuôn mặt đã tạo nên một giải pháp hiện đại, phù hợp với xu hướng phát triển của y tế thông minh.
                </div>
                <br></br>
                <hr></hr>
                <div>
                    Với sự kết hợp giữa quản lý người dùng, hồ sơ bệnh án điện tử và công nghệ nhận diện khuôn mặt, ứng dụng không chỉ đáp ứng nhu cầu hiện tại của các cơ sở y tế mà còn mở ra nhiều tiềm năng phát triển trong tương lai. Hệ thống có thể được mở rộng để tích hợp thêm các chức năng như thống kê, phân tích dữ liệu y tế, hỗ trợ chẩn đoán thông minh hoặc kết nối với các hệ thống y tế khác. Qua đó, ứng dụng góp phần nâng cao hiệu quả quản lý, cải thiện trải nghiệm của bệnh nhân và thúc đẩy quá trình chuyển đổi số trong lĩnh vực chăm sóc sức khỏe.
                </div>
                <br></br>
                <hr></hr>
            </Modal>
        </>
    );
};

export default IntroAppInAdmin;