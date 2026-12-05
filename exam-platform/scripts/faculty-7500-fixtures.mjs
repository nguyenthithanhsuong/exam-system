// Synthetic teaching fixtures for UI/performance testing only.
// Difficulty 1..6 is a test classification, NOT an academically calibrated rating.
export const demoSubjects = [
  {
    code: "LTP101",
    name: "Kỹ thuật lập trình",
    chapters: [
      [
        "CH01",
        "Biến, kiểu dữ liệu và phạm vi",
        `Biến|Vị trí lưu dữ liệu có tên và giá trị có thể thay đổi
Hằng|Giá trị được khai báo để không thay đổi trong quá trình chạy
Kiểu số nguyên|Kiểu dữ liệu biểu diễn số không có phần thập phân
Kiểu Boolean|Kiểu dữ liệu chỉ nhận đúng hoặc sai
Kiểu chuỗi|Kiểu dữ liệu biểu diễn dãy ký tự
Phép gán|Thao tác cập nhật giá trị cho một biến
Khởi tạo biến|Thao tác đặt giá trị ban đầu khi khai báo biến
Phạm vi biến|Vùng mã nguồn nơi một biến có thể được truy cập
Ép kiểu|Thao tác chuyển biểu diễn giá trị giữa các kiểu dữ liệu
Giá trị null|Giá trị dùng để biểu diễn sự vắng mặt của một đối tượng hoặc tham chiếu`,
      ],
      [
        "CH02",
        "Toán tử và biểu thức",
        `Toán tử cộng|Phép toán tạo tổng của hai toán hạng số
Toán tử chia lấy dư|Phép toán trả về phần dư của phép chia nguyên
Toán tử so sánh|Phép toán đánh giá quan hệ giữa hai giá trị và trả về Boolean
Toán tử AND|Phép toán logic chỉ đúng khi cả hai điều kiện đều đúng
Toán tử OR|Phép toán logic đúng khi có ít nhất một điều kiện đúng
Toán tử NOT|Phép toán logic đảo giá trị đúng thành sai và ngược lại
Độ ưu tiên toán tử|Quy tắc xác định phép toán được đánh giá trước trong biểu thức
Biểu thức|Cấu trúc kết hợp toán hạng và toán tử để tạo ra giá trị
Đánh giá ngắn mạch|Cách bỏ qua toán hạng còn lại khi đã xác định kết quả logic
Toán tử tăng|Phép toán tăng giá trị số thêm một đơn vị`,
      ],
      [
        "CH03",
        "Cấu trúc điều khiển",
        `If|Cấu trúc chỉ thực thi một nhánh khi điều kiện đúng
Else|Nhánh được thực thi khi điều kiện if không thỏa
Switch|Cấu trúc chọn nhánh dựa trên giá trị biểu thức
For|Vòng lặp thường có phần khởi tạo, điều kiện và cập nhật
While|Vòng lặp kiểm tra điều kiện trước mỗi lần chạy thân vòng
Do while|Vòng lặp thực thi thân ít nhất một lần trước khi kiểm tra điều kiện
Break|Lệnh kết thúc sớm vòng lặp hoặc nhánh switch hiện tại
Continue|Lệnh bỏ qua phần còn lại của lượt lặp hiện tại
Vòng lặp lồng nhau|Cấu trúc có một vòng lặp nằm bên trong vòng lặp khác
Điều kiện dừng|Biểu thức xác định khi nào vòng lặp không tiếp tục`,
      ],
      [
        "CH04",
        "Hàm và lời gọi",
        `Hàm|Khối lệnh có thể gọi lại để thực hiện một nhiệm vụ
Tham số|Tên biến được khai báo trong định nghĩa hàm để nhận đầu vào
Đối số|Giá trị thực tế truyền vào khi gọi hàm
Giá trị trả về|Dữ liệu hàm gửi trở lại nơi gọi bằng cơ chế trả về
Đệ quy|Kỹ thuật trong đó hàm gọi lại chính nó
Trường hợp cơ sở|Điều kiện chấm dứt chuỗi lời gọi đệ quy
Ngăn xếp lời gọi|Cấu trúc theo dõi các hàm đang được thực thi chưa hoàn tất
Biến cục bộ|Biến được khai báo trong hàm hoặc khối và có phạm vi giới hạn
Hàm thuần|Hàm không gây tác dụng phụ và cho cùng kết quả với cùng đầu vào
Tác dụng phụ|Sự thay đổi trạng thái bên ngoài kết quả trả về của hàm`,
      ],
      [
        "CH05",
        "Mảng và chuỗi",
        `Mảng|Cấu trúc lưu một dãy phần tử có thể truy cập bằng chỉ số
Chỉ số mảng|Vị trí dùng để truy cập một phần tử trong mảng
Độ dài mảng|Số lượng phần tử hiện có trong mảng
Duyệt mảng|Thao tác lần lượt xử lý các phần tử trong mảng
Mảng hai chiều|Cấu trúc có thể biểu diễn dữ liệu theo hàng và cột
Chuỗi ký tự|Dãy ký tự được xử lý như một giá trị văn bản
Ghép chuỗi|Thao tác nối hai hoặc nhiều chuỗi thành một chuỗi
Cắt chuỗi|Thao tác lấy một đoạn liên tiếp từ chuỗi nguồn
Tách chuỗi|Thao tác chia chuỗi theo dấu phân cách
Lỗi vượt chỉ số|Lỗi truy cập phần tử tại vị trí nằm ngoài phạm vi mảng`,
      ],
    ],
  },
  {
    code: "CSDL201",
    name: "Cơ sở dữ liệu",
    chapters: [
      [
        "CH01",
        "Mô hình thực thể–liên kết",
        `Thực thể|Đối tượng có thể phân biệt và cần lưu thông tin trong miền nghiệp vụ
Thuộc tính|Đặc trưng dùng để mô tả một thực thể
Mối liên kết|Quan hệ nghiệp vụ giữa hai hoặc nhiều kiểu thực thể
Bội số một-nhiều|Liên kết trong đó một đối tượng liên hệ được với nhiều đối tượng phía còn lại
Bội số nhiều-nhiều|Liên kết cho phép nhiều đối tượng ở mỗi phía liên hệ với nhau
Sơ đồ ER|Sơ đồ biểu diễn thực thể, thuộc tính và liên kết giữa chúng
Thực thể yếu|Thực thể cần khóa của thực thể chủ để được định danh đầy đủ
Tham gia toàn phần|Ràng buộc yêu cầu mọi thực thể của một tập phải tham gia liên kết
Khóa định danh|Tập thuộc tính dùng để xác định duy nhất một thực thể
Thuộc tính đa trị|Thuộc tính có thể có nhiều giá trị cho cùng một thực thể`,
      ],
      [
        "CH02",
        "Mô hình quan hệ",
        `Quan hệ|Bảng logic gồm các bộ dữ liệu có cùng tập thuộc tính
Bộ|Một hàng dữ liệu trong quan hệ
Thuộc tính quan hệ|Một cột được định nghĩa trong lược đồ quan hệ
Miền giá trị|Tập giá trị hợp lệ của một thuộc tính
Khóa chính|Thuộc tính hoặc nhóm thuộc tính định danh duy nhất một hàng
Khóa ngoại|Thuộc tính dùng để tham chiếu khóa ở quan hệ khác
Toàn vẹn tham chiếu|Ràng buộc đảm bảo tham chiếu khóa ngoại hợp lệ
Khóa ứng viên|Tập thuộc tính tối thiểu có khả năng định danh duy nhất một hàng
Khóa ghép|Khóa được tạo từ hai hoặc nhiều thuộc tính
Giá trị NULL|Giá trị biểu diễn thông tin chưa biết hoặc không có trong cột`,
      ],
      [
        "CH03",
        "Truy vấn SQL",
        `SELECT|Mệnh đề xác định các cột hoặc biểu thức cần trả về
WHERE|Mệnh đề lọc các hàng trước bước nhóm dữ liệu
JOIN|Phép kết hợp hàng từ các nguồn dữ liệu theo điều kiện liên kết
GROUP BY|Mệnh đề gom hàng theo giá trị của nhóm biểu thức
HAVING|Mệnh đề lọc các nhóm sau khi tổng hợp
ORDER BY|Mệnh đề sắp xếp các hàng trong kết quả
DISTINCT|Từ khóa loại các hàng trùng nhau trong phép chiếu kết quả
COUNT|Hàm tổng hợp dùng để đếm hàng hoặc giá trị khác NULL
LIMIT|Mệnh đề giới hạn số hàng được trả về trong một số hệ quản trị
Truy vấn con|Truy vấn được lồng trong một truy vấn SQL khác`,
      ],
      [
        "CH04",
        "Chuẩn hóa và ràng buộc",
        `Dạng chuẩn một|Yêu cầu giá trị thuộc tính trong mỗi ô mang tính nguyên tử theo mô hình quan hệ
Dạng chuẩn hai|Dạng chuẩn một và không có phụ thuộc bộ phận vào khóa ứng viên
Dạng chuẩn ba|Dạng chuẩn hai và hạn chế phụ thuộc bắc cầu của thuộc tính không khóa
Phụ thuộc hàm|Quan hệ trong đó giá trị nhóm thuộc tính xác định giá trị nhóm khác
Phụ thuộc bộ phận|Sự phụ thuộc vào một phần thực sự của khóa ghép
Phụ thuộc bắc cầu|Sự xác định thuộc tính thông qua thuộc tính trung gian
UNIQUE|Ràng buộc yêu cầu các giá trị khóa được kiểm soát tính duy nhất
NOT NULL|Ràng buộc không cho một cột nhận giá trị NULL
CHECK|Ràng buộc buộc dữ liệu thỏa một biểu thức điều kiện
Phi chuẩn hóa|Kỹ thuật thêm dư thừa có kiểm soát để hỗ trợ nhu cầu truy vấn`,
      ],
      [
        "CH05",
        "Giao dịch và chỉ mục",
        `Giao dịch|Đơn vị công việc gồm một hay nhiều thao tác dữ liệu được xử lý nhất quán
Atomicity|Tính chất giao dịch thực hiện toàn bộ hoặc không thực hiện phần nào
Consistency|Tính chất yêu cầu giao dịch đưa dữ liệu từ trạng thái hợp lệ sang trạng thái hợp lệ
Isolation|Tính chất giới hạn ảnh hưởng lẫn nhau giữa giao dịch đồng thời
Durability|Tính chất duy trì kết quả giao dịch đã xác nhận
COMMIT|Lệnh xác nhận các thay đổi của giao dịch
ROLLBACK|Lệnh hủy thay đổi chưa xác nhận của giao dịch
Chỉ mục|Cấu trúc dữ liệu phụ trợ nhằm tăng tốc truy cập theo khóa tìm kiếm
Deadlock|Tình trạng các giao dịch chờ nhau khiến không giao dịch nào tiến được
Query plan|Kế hoạch thực thi do hệ quản trị chọn để xử lý truy vấn`,
      ],
    ],
  },
  {
    code: "CTDL201",
    name: "Cấu trúc dữ liệu và giải thuật",
    chapters: [
      [
        "CH01",
        "Mảng và danh sách liên kết",
        `Mảng tĩnh|Dãy phần tử có kích thước được xác định cố định theo cấu trúc
Mảng động|Dãy phần tử có thể mở rộng dung lượng lưu trữ khi cần
Danh sách liên kết|Dãy nút kết nối bằng các tham chiếu tới nút khác
Nút|Phần tử của danh sách liên kết chứa dữ liệu và liên kết
Con trỏ head|Tham chiếu đến phần tử đầu của danh sách liên kết
Con trỏ tail|Tham chiếu đến phần tử cuối của danh sách liên kết
Duyệt tuyến tính|Thao tác thăm từng phần tử theo thứ tự để tìm hoặc xử lý
Chèn đầu danh sách|Thao tác thêm nút mới trước nút head hiện tại
Xóa nút|Thao tác loại phần tử và nối lại các liên kết liên quan
Truy cập ngẫu nhiên|Khả năng lấy phần tử bằng chỉ số trực tiếp mà không duyệt tuần tự`,
      ],
      [
        "CH02",
        "Stack và Queue",
        `Stack|Cấu trúc dữ liệu thêm và lấy phần tử ở cùng một đầu
LIFO|Nguyên tắc phần tử vào sau được lấy ra trước
Push|Thao tác thêm phần tử lên đỉnh stack
Pop|Thao tác lấy và loại phần tử trên đỉnh stack
Peek|Thao tác xem phần tử đỉnh mà không loại bỏ
Queue|Cấu trúc dữ liệu thêm cuối và lấy đầu theo thứ tự
FIFO|Nguyên tắc phần tử vào trước được lấy ra trước
Enqueue|Thao tác thêm phần tử vào cuối queue
Dequeue|Thao tác lấy và loại phần tử đầu queue
Deque|Cấu trúc hàng đợi cho phép thêm và lấy ở cả hai đầu`,
      ],
      [
        "CH03",
        "Cây và tìm kiếm",
        `Cây|Cấu trúc phân cấp gồm các nút và quan hệ cha-con không tạo chu trình
Nút gốc|Nút không có nút cha trong cây
Nút lá|Nút không có nút con trong cây
Cây nhị phân|Cây mà mỗi nút có nhiều nhất hai nút con
Cây tìm kiếm nhị phân|Cây nhị phân có quy tắc sắp thứ tự khóa giữa các nhánh
Duyệt inorder|Cách thăm nhánh trái, nút hiện tại, rồi nhánh phải
Duyệt preorder|Cách thăm nút hiện tại trước các nhánh con
Duyệt postorder|Cách thăm các nhánh con trước nút hiện tại
Chiều cao cây|Độ dài đường đi xa nhất tính từ một nút đến nút lá theo quy ước
Tìm kiếm nhị phân|Thuật toán thu hẹp một nửa không gian tìm trên dữ liệu có thứ tự`,
      ],
      [
        "CH04",
        "Thuật toán sắp xếp",
        `Bubble sort|Thuật toán so sánh và hoán đổi các phần tử kề nhau qua nhiều lượt
Selection sort|Thuật toán chọn phần tử nhỏ nhất từ đoạn chưa sắp xếp theo từng lượt
Insertion sort|Thuật toán chèn từng phần tử vào đúng vị trí trong đoạn đã sắp xếp
Merge sort|Thuật toán chia để trị bằng cách chia dãy rồi trộn các dãy con
Quick sort|Thuật toán chia để trị dựa trên phần tử chốt và phép phân hoạch
Pivot|Phần tử mốc được dùng để phân hoạch dữ liệu trong quick sort
Sắp xếp ổn định|Tính chất giữ nguyên thứ tự tương đối giữa các phần tử bằng khóa
Sắp xếp tại chỗ|Cách sắp xếp chỉ cần thêm lượng bộ nhớ phụ nhỏ theo quy ước
Độ phức tạp thời gian|Cách mô tả quy mô bước tính theo kích thước đầu vào
O(n log n)|Cận tăng trưởng thường gặp của các giải thuật sắp xếp hiệu quả`,
      ],
      [
        "CH05",
        "Đồ thị và thuật toán",
        `Đồ thị|Cấu trúc gồm các đỉnh và những cạnh nối các đỉnh
Đỉnh|Đối tượng hoặc trạng thái được biểu diễn trong đồ thị
Cạnh|Liên kết nối hai đỉnh theo mô hình đồ thị
Đồ thị có hướng|Đồ thị mà mỗi cạnh mang chiều từ một đỉnh đến đỉnh khác
Đồ thị có trọng số|Đồ thị gán giá trị chi phí hoặc khoảng cách cho cạnh
Danh sách kề|Biểu diễn đồ thị bằng danh sách láng giềng của từng đỉnh
Ma trận kề|Biểu diễn đồ thị bằng bảng thể hiện liên kết giữa các cặp đỉnh
BFS|Thuật toán duyệt đồ thị theo từng lớp khoảng cách qua hàng đợi
DFS|Thuật toán duyệt đi sâu theo nhánh trước khi quay lui
Dijkstra|Thuật toán tìm đường ngắn nhất từ một nguồn khi trọng số cạnh không âm`,
      ],
    ],
  },
  {
    code: "MMT301",
    name: "Mạng máy tính",
    chapters: [
      [
        "CH01",
        "Mô hình mạng và giao thức",
        `Mô hình OSI|Mô hình tham chiếu truyền thông gồm bảy tầng
Mô hình TCP/IP|Mô hình kiến trúc giao thức dùng để xây dựng Internet
Tầng ứng dụng|Tầng cung cấp giao thức phục vụ ứng dụng như HTTP
Tầng vận chuyển|Tầng truyền dữ liệu đầu cuối giữa các tiến trình
Tầng mạng|Tầng chịu trách nhiệm định tuyến gói giữa các mạng
Tầng liên kết dữ liệu|Tầng điều khiển truyền frame trong một liên kết mạng
Tầng vật lý|Tầng truyền tín hiệu và bit qua môi trường vật lý
Đóng gói|Quá trình mỗi tầng bổ sung thông tin điều khiển vào dữ liệu
Gói tin|Đơn vị dữ liệu thường được chuyển tại tầng mạng
Cổng giao thức|Số dùng để phân biệt điểm cuối dịch vụ ở tầng vận chuyển`,
      ],
      [
        "CH02",
        "Địa chỉ IP và subnet",
        `IPv4|Giao thức địa chỉ mạng sử dụng địa chỉ dài 32 bit
IPv6|Giao thức địa chỉ mạng sử dụng địa chỉ dài 128 bit
Subnet mask|Mặt nạ xác định phần mạng và phần host của địa chỉ IP
CIDR|Cách ký hiệu tiền tố địa chỉ theo số bit mạng
Default gateway|Địa chỉ router được dùng để chuyển gói ra ngoài mạng cục bộ
Địa chỉ private|Dải địa chỉ IP dành cho sử dụng nội bộ không định tuyến toàn cục trực tiếp
NAT|Cơ chế ánh xạ địa chỉ giữa các vùng mạng
Tiền tố mạng|Các bit đầu của địa chỉ biểu diễn phần mạng
Phần host|Các bit còn lại dùng để chỉ định thiết bị trong subnet
Subnetting|Thao tác chia một vùng địa chỉ IP thành những mạng con`,
      ],
      [
        "CH03",
        "Ethernet và chuyển mạch",
        `Ethernet|Họ công nghệ mạng cục bộ thường dùng frame và địa chỉ MAC
Switch|Thiết bị lớp liên kết chuyển tiếp frame dựa trên bảng MAC
MAC address|Địa chỉ liên kết dùng để xác định giao diện mạng trong Ethernet
Frame|Đơn vị dữ liệu được đóng gói tại tầng liên kết dữ liệu
Bảng MAC|Bảng ánh xạ địa chỉ MAC đến cổng vật lý trên switch
VLAN|Cơ chế phân chia miền broadcast logic trên cùng hạ tầng chuyển mạch
Spanning Tree|Cơ chế giúp hạn chế vòng lặp lớp hai trong mạng chuyển mạch
Full duplex|Chế độ truyền và nhận dữ liệu đồng thời trên liên kết
ARP|Giao thức tìm địa chỉ MAC tương ứng với địa chỉ IPv4 trong mạng cục bộ
Broadcast domain|Tập thiết bị có thể nhận cùng khung broadcast lớp hai`,
      ],
      [
        "CH04",
        "TCP và UDP",
        `TCP|Giao thức vận chuyển hướng kết nối cung cấp luồng byte tin cậy có thứ tự
UDP|Giao thức vận chuyển không kết nối cung cấp datagram với overhead thấp
Three-way handshake|Thủ tục SYN, SYN-ACK, ACK để thiết lập kết nối TCP
Sequence number|Trường số thứ tự dùng để theo dõi vị trí byte trong luồng TCP
Acknowledgment|Thông báo xác nhận dữ liệu đã được nhận theo quy tắc TCP
Retransmission|Thao tác gửi lại dữ liệu khi phát hiện thất lạc
Flow control|Cơ chế điều tiết tốc độ gửi theo khả năng nhận của đầu kia
Congestion control|Cơ chế điều chỉnh truyền để hạn chế quá tải trong mạng
Socket|Đầu mút truyền thông kết hợp địa chỉ và thông tin vận chuyển
Port number|Số định danh dịch vụ hoặc tiến trình tại tầng vận chuyển`,
      ],
      [
        "CH05",
        "Dịch vụ mạng và bảo mật",
        `DNS|Dịch vụ phân giải tên miền thành thông tin tài nguyên như địa chỉ IP
HTTP|Giao thức trao đổi yêu cầu và phản hồi cho ứng dụng web
HTTPS|HTTP được bảo vệ bằng TLS khi truyền qua mạng
TLS|Giao thức cung cấp xác thực và bảo vệ tính bí mật toàn vẹn đường truyền
HTTP 200|Mã trạng thái cho biết yêu cầu HTTP đã thành công
HTTP 404|Mã trạng thái cho biết không tìm thấy tài nguyên được yêu cầu
Chứng chỉ số|Tài liệu số liên kết danh tính với khóa công khai theo cơ chế chứng thực
DHCP|Giao thức tự động cấp thông số cấu hình mạng cho thiết bị
Firewall|Cơ chế kiểm soát lưu lượng dựa trên chính sách cho phép và chặn
VPN|Cơ chế tạo kết nối mạng logic được bảo vệ qua hạ tầng không tin cậy`,
      ],
    ],
  },
  {
    code: "CNPM301",
    name: "Công nghệ phần mềm",
    chapters: [
      [
        "CH01",
        "Yêu cầu phần mềm",
        `Yêu cầu chức năng|Mô tả hành vi hoặc chức năng mà hệ thống phải cung cấp
Yêu cầu phi chức năng|Ràng buộc chất lượng như hiệu năng, bảo mật hoặc tính sẵn sàng
Use case|Mô tả tương tác giữa tác nhân và hệ thống nhằm đạt mục tiêu
Actor|Vai trò bên ngoài tương tác với hệ thống trong use case
Tiêu chí chấp nhận|Điều kiện kiểm chứng để xác định tính năng đạt yêu cầu
Stakeholder|Người hoặc nhóm chịu ảnh hưởng hay có lợi ích trong dự án
Truy vết yêu cầu|Khả năng liên kết yêu cầu với thiết kế, mã nguồn và kiểm thử
User story|Mô tả ngắn nhu cầu người dùng theo góc nhìn vai trò và giá trị
Product backlog|Danh sách công việc và yêu cầu được sắp xếp để quản lý sản phẩm
Phạm vi dự án|Ranh giới những công việc và kết quả được cam kết thực hiện`,
      ],
      [
        "CH02",
        "Thiết kế và UML",
        `Class diagram|Sơ đồ biểu diễn lớp, thuộc tính, phương thức và quan hệ
Sequence diagram|Sơ đồ mô tả thứ tự tương tác thông điệp theo thời gian
Activity diagram|Sơ đồ mô tả luồng công việc và các nhánh điều kiện
Component diagram|Sơ đồ biểu diễn các thành phần phần mềm và phụ thuộc
Deployment diagram|Sơ đồ mô tả việc bố trí thành phần trên các nút triển khai
Interface|Hợp đồng khai báo các thao tác mà thành phần cung cấp
Cohesion|Mức độ các trách nhiệm bên trong một mô-đun liên quan với nhau
Coupling|Mức độ phụ thuộc giữa các mô-đun của hệ thống
Encapsulation|Nguyên tắc giấu trạng thái nội bộ và cung cấp giao diện truy cập
Kiến trúc phân lớp|Cách tổ chức hệ thống thành các tầng trách nhiệm riêng`,
      ],
      [
        "CH03",
        "Kiểm thử phần mềm",
        `Unit test|Kiểm thử đơn vị nhỏ của mã nguồn trong phạm vi cô lập
Integration test|Kiểm thử tương tác giữa nhiều thành phần tích hợp
System test|Kiểm thử hành vi hệ thống hoàn chỉnh so với yêu cầu
Acceptance test|Kiểm thử xác nhận sản phẩm đáp ứng tiêu chí nghiệm thu
Regression test|Kiểm thử lại để phát hiện chức năng cũ hỏng sau thay đổi
Smoke test|Bộ kiểm tra nhanh nhằm xác nhận chức năng trọng yếu có thể chạy
Test case|Đặc tả đầu vào, bước thực hiện và kết quả mong đợi
Assertion|Phát biểu kiểm tra kết quả thực tế so với kỳ vọng
Test coverage|Chỉ số phản ánh phạm vi mã hoặc điều kiện được kiểm tra
Boundary value analysis|Kỹ thuật chọn giá trị kiểm thử quanh các ranh giới đầu vào`,
      ],
      [
        "CH04",
        "Quản lý mã nguồn và CI/CD",
        `Git|Hệ thống quản lý phiên bản phân tán
Commit|Ảnh chụp thay đổi được ghi vào lịch sử repository
Branch|Nhánh phát triển độc lập dựa trên một dòng lịch sử mã nguồn
Merge|Thao tác kết hợp thay đổi từ các nhánh
Pull request|Đề nghị xem xét và tích hợp thay đổi mã nguồn
Code review|Hoạt động kiểm tra chất lượng thay đổi trước khi tích hợp
Continuous Integration|Thực hành tích hợp thường xuyên kèm kiểm tra tự động
Continuous Delivery|Thực hành luôn duy trì phiên bản sẵn sàng phát hành
Pipeline|Chuỗi công việc tự động để kiểm tra, build và triển khai
Rollback|Thao tác đưa hệ thống trở lại phiên bản đã biết hoạt động ổn định`,
      ],
      [
        "CH05",
        "Vận hành và bảo trì",
        `Monitoring|Hoạt động quan sát trạng thái và hiệu năng của hệ thống
Logging|Hoạt động ghi lại các sự kiện phục vụ điều tra và vận hành
Metric|Giá trị đo lường định lượng về hoạt động hệ thống
Alert|Tín hiệu cảnh báo khi phát hiện điều kiện vượt ngưỡng
Incident|Sự cố gây hoặc có nguy cơ gây gián đoạn dịch vụ
SLA|Cam kết mức dịch vụ giữa đơn vị cung cấp và khách hàng
Backup|Bản sao dữ liệu được tạo để phục hồi khi cần
Restore|Thao tác khôi phục hệ thống hoặc dữ liệu từ bản sao lưu
Postmortem|Hoạt động phân tích nguyên nhân và bài học sau sự cố
Technical debt|Chi phí kỹ thuật trong tương lai do những thỏa hiệp thiết kế hiện tại`,
      ],
    ],
  },
];

export const difficultyLevels = Object.freeze([1, 2, 3, 4, 5, 6]);
export const matrixProfiles = [
  { code: "01", name: "Kiến thức nền", levels: [1, 2], count: 5 },
  { code: "02", name: "Cơ bản – thông hiểu", levels: [1, 2, 3], count: 6 },
  { code: "03", name: "Thông hiểu – vận dụng", levels: [2, 3], count: 6 },
  { code: "04", name: "Vận dụng", levels: [3, 4], count: 7 },
  { code: "05", name: "Phân tích", levels: [4, 5], count: 7 },
  { code: "06", name: "Nâng cao", levels: [5, 6], count: 6 },
  {
    code: "07",
    name: "Cân bằng sáu mức",
    levels: [1, 2, 3, 4, 5, 6],
    count: 5,
  },
  { code: "08", name: "Thiên về mức trung bình", levels: [2, 3, 4], count: 6 },
  { code: "09", name: "Tổng hợp 1–5", levels: [1, 2, 3, 4, 5], count: 5 },
  {
    code: "10",
    name: "Tổng hợp đủ sáu mức",
    levels: [1, 2, 3, 4, 5, 6],
    count: 5,
  },
];

function getConcepts(raw) {
  const rows = raw
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.split("|"));
  if (
    rows.length !== 10 ||
    rows.some((r) => r.length !== 2 || !r.every(Boolean))
  )
    throw Error("Mỗi chương cần đúng 10 khái niệm có tên và mô tả");
  return rows;
}

export const sampleLecturers = [
  "Nguyễn Thị Thu Hà",
  "Trần Minh Phương",
  "Lê Quốc Bảo",
  "Phạm Ngọc Ánh",
  "Đỗ Thanh Bình",
];
function countsFor(subject, chapter) {
  const si = demoSubjects.indexOf(subject),
    ci = subject.chapters.indexOf(chapter);
  const base = [43, 58, 62, 54, 46, 37],
    shift = (si * 3 + ci * 2) % 6;
  // Sáu mức không đều nhau, mỗi chương có một phân bố khác nhau; tổng mỗi file = 300.
  const out = Array.from({ length: 6 }, (_, i) => base[(i + shift) % 6]);
  const variation = (si + ci) % 5;
  out[ci % 6] += variation;
  out[(ci + 3) % 6] -= variation;
  return out;
}
export function makeChapterQuestions(subject, chapter) {
  const [chapterCode, chapterTitle, raw] = chapter,
    concepts = getConcepts(raw);
  const codePrefix = `${subject.code}-${chapterCode}`;
  const subjectLabel = subject.name;
  const prompts = [
    (term, ctx) =>
      `Trong học phần ${subjectLabel}, tình huống ${ctx}: phát biểu nào mô tả đúng khái niệm “${term}”?`,
    (term, ctx) =>
      `Khi xử lý nội dung ${chapterTitle} (${ctx}), nhận định chính xác về “${term}” là gì?`,
    (term, ctx) =>
      `Giảng viên yêu cầu giải thích thuật ngữ “${term}” trong bài ${chapterTitle}. Chọn diễn giải phù hợp nhất.`,
    (term, ctx) =>
      `Trong buổi thực hành ${chapterTitle}, cần phân biệt “${term}” với những thuật ngữ gần nghĩa. Chọn mô tả đúng.`,
    (term, ctx) =>
      `Xét một bài tập về ${chapterTitle}. Ý nghĩa kỹ thuật chính xác của “${term}” là gì?`,
    (term, ctx) =>
      `Để hoàn thiện báo cáo học phần ${subjectLabel} (${ctx}), sinh viên cần định nghĩa đúng “${term}”. Chọn đáp án đúng.`,
    (term, ctx) =>
      `Trong tình huống kiểm tra kiến thức ${chapterTitle}, phát biểu nào về “${term}” phù hợp với lý thuyết?`,
    (term, ctx) =>
      `Khi áp dụng kiến thức ${subjectLabel} vào ${ctx}, “${term}” được hiểu như thế nào?`,
  ];
  const scenarios = [
    "bài tập trên lớp",
    "phân tích yêu cầu",
    "thực hành theo nhóm",
    "kiểm tra mã nguồn",
    "thiết kế hệ thống",
    "đánh giá phương án",
    "báo cáo tiến độ",
    "ôn tập cuối chương",
  ];
  const out = [];
  for (const [index, amount] of countsFor(subject, chapter).entries()) {
    const difficulty = index + 1;
    for (let n = 0; n < amount; n++) {
      const conceptIndex = Math.floor((n * 10) / amount),
        contextIndex = (n + index) % scenarios.length;
      const [term, correct] = concepts[conceptIndex];
      const distractors = [1, 2, 3].map(
        (k) => concepts[(conceptIndex + k * 2 + index + 1) % 10][1],
      );
      // Tất cả đáp án nhiễu khác đáp án đúng và khác nhau (đảm bảo ở mỗi mức).
      const validDistractors = distractors.filter((d) => d !== correct);
      for (const [, description] of concepts)
        if (
          validDistractors.length < 3 &&
          description !== correct &&
          !validDistractors.includes(description)
        )
          validDistractors.push(description);
      const answerAt = (n + index + chapterCode.charCodeAt(3)) % 4;
      const choices = Array(4);
      choices[answerAt] = correct;
      for (let i = 0, j = 0; i < 4; i++)
        if (i !== answerAt) choices[i] = validDistractors[j++];
      const questionCode = `${codePrefix}-D${difficulty}-Q${String(n + 1).padStart(3, "0")}`;
      out.push({
        subjectCode: subject.code,
        outcomeCode: chapterCode,
        difficulty,
        type: "MCQ_SINGLE",
        stem: `[${questionCode}] ${prompts[(n + index) % prompts.length](term, scenarios[contextIndex])}`,
        choices,
        correctIndex: answerAt,
        author: sampleLecturers[demoSubjects.indexOf(subject)],
      });
    }
  }
  if (out.length !== 300 || out.some((q) => new Set(q.choices).size !== 4))
    throw Error("Ngân hàng ví dụ không đạt ràng buộc");
  return out;
}
export function makeSubjectMatrices(subject) {
  return matrixProfiles.map((profile, i) => ({
    code: `MT-${subject.code}-${profile.code}`,
    name: `${subject.name} – ${profile.name}`,
    rows: subject.chapters.flatMap(([outcomeCode], chapterIndex) =>
      profile.levels.map((difficulty) => ({
        subjectCode: subject.code,
        outcomeCode,
        difficulty,
        count: profile.count + ((chapterIndex + i + difficulty) % 4),
      })),
    ),
  }));
}
