using Dapper;
using System.Data;
using System.Data.SqlClient;
using QuanLyThuPhiChungCu.Model.Nor;
using QuanLyThuPhiChungCu.Model.DTOs;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;


namespace QuanLyThuPhiChungCu.Repositories
{
    public class UsersRepo : BaseRepo,IUsersRepo
    {
        private readonly IDebtsRepo debtsRepo;
        private readonly IBillsRepo billsRepo; 
        public UsersRepo(IConfiguration configuration) : base(configuration)
        {
            debtsRepo = new DebtsRepo(configuration);
            billsRepo = new BillsRepo(_configuration);
        }
        
        public async Task<string> GetYourNameUser(int iduser)
        {
            using var con = Getconnection();
            string query = "Select username from Users where UserId = @iduser";
            var usname = await con.QuerySingleAsync<string>(query, new { iduser = iduser });
            return usname;
        }
        public async Task<Users> GetUserByIdAsync(long id)
        {
            using var con = Getconnection();
            string query = "SELECT * FROM Users WHERE UserId = @id";
            var user = await con.QueryFirstOrDefaultAsync<Users>(query, new { id });
            return user;
        }
        public async Task<Users> GetUserByEmail(string email)
        {
            using var con = Getconnection();
            var query = $@"Select * from Users where Email = '{email}'";
            var res = await con.QuerySingleAsync<Users>(query);
            return res; 
        }
        public async Task<IEnumerable<Users>> GetAllUsersAsync()
        {
            using var con = Getconnection();
            string query = "SELECT * FROM Users";
            var users = await con.QueryAsync<Users>(query);
            return users;
        }

        public async Task<int> GetUserCountAsync()
        {
            using var con = Getconnection();
            string query = "SELECT COUNT(*) FROM Users";
            var count = await con.QuerySingleAsync<int>(query);
            return count;
        }

        public async Task<IEnumerable<UserWithApartmentDto>> GetUsersWithApartmentAsync()
        {
            using var con = Getconnection();
            string query = @"SELECT u.*, a.Apartment_name 
                           FROM Users AS u 
                           JOIN TenantApartments AS ta ON u.UserId = ta.UserId
                           JOIN Apartments AS a ON a.DepartID = ta.DepartID";
            var result = await con.QueryAsync<UserWithApartmentDto>(query);
            return result;
        }

        public async Task<long> CreateUserAsync(Users user)
        {
            return await AddnewAsync<Users>(user);
        }

        public async Task<int> UpdateUserAsync(Users user, long id)
        {
            return await UpdateAsync<Users>(user, id);
        }

        public async Task<int> DeleteUserAsync(long id)
        {
            return await DeleteAsync<Users>(id);
        }

        public async Task<TenantDashbroad> GetFullAPi_4_DBU(Users u)
        {
            if (u == null || u.UserId == null)
                throw new ArgumentException("User is null or UserId is missing");

            var userId = u.UserId.Value;
            var now = DateTime.Now;

            // Tổng nợ
            var totalDebt = await debtsRepo.GetSumDebtofUserAsync(userId);
            // Số hóa đơn chưa thanh toán
            var unpaidBills = await billsRepo.GetUnpaidBillCountAsync((int)userId);
            // Nợ phải trả tháng này
            var mustPaidThisMonth = await debtsRepo.GetDebtByMonthAsync(now.Month, userId);
            // Trung bình chi tiêu hàng tháng
            var avgMonthly = await billsRepo.GetAverageTotalAmountAsync((int)userId);
            // 5 hóa đơn gần nhất
            var recentBill = (await billsRepo.GetRecentBill_of_User((int)userId))?.ToList() ?? new List<Bills>();

            return new TenantDashbroad
            {
                totalDebt = (int)totalDebt,
                unpaidBills = unpaidBills,
                must_paidThisMonth = (int)mustPaidThisMonth,
                avgMonthly = (double)avgMonthly,
                recent_bill = recentBill
            };
        }
        public string GenerateJwt(Users user)
        {
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]) // khóa bí mật 
            );

            var creds = new SigningCredentials( // chữ ký 
                key,
                SecurityAlgorithms.HmacSha256
            );

            var claims = new[]{ // tùy vào field trong từng dự án mà chọn các field tùy chỉnh 
                new Claim(JwtRegisteredClaimNames.Sub, user.UserId.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim("Username", user.Username ?? ""),
                new Claim(ClaimTypes.Role, user.Role ?? ""),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        public Users DecodeJwt(string token)
        {
            try
            {
                Console.WriteLine("[REPO] 🔓 Starting JWT decode...");
                Console.WriteLine($"[REPO] Token: {token.Substring(0, Math.Min(50, token.Length))}...");
                
                var tokenHandler = new JwtSecurityTokenHandler();
                var key = Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]);
                
                Console.WriteLine($"[REPO] JWT Key length: {key.Length}");
                Console.WriteLine($"[REPO] ValidIssuer: {_configuration["Jwt:Issuer"]}");
                Console.WriteLine($"[REPO] ValidAudience: {_configuration["Jwt:Audience"]}");

                var validationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateIssuerSigningKey = true,
                    ValidateLifetime = true,
                    ValidIssuer = _configuration["Jwt:Issuer"],
                    ValidAudience = _configuration["Jwt:Audience"],
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ClockSkew = TimeSpan.Zero
                };

                Console.WriteLine("[REPO] Validating token...");
                var principal = tokenHandler.ValidateToken(token, validationParameters, out var validatedToken);
                Console.WriteLine("[REPO] ✅ Token validated successfully");

                // Lấy giá trị claims với kiểm tra null
                var userIdClaim = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);
                var emailClaim = principal.FindFirstValue(JwtRegisteredClaimNames.Email);
                var usernameClaim = principal.FindFirstValue("Username");
                var roleClaim = principal.FindFirstValue(ClaimTypes.Role);

                Console.WriteLine($"[REPO] Claims - UserId: {userIdClaim}, Email: {emailClaim}, Username: {usernameClaim}, Role: {roleClaim}");

                // Kiểm tra và xử lý null
                if (string.IsNullOrEmpty(userIdClaim))
                {
                    Console.WriteLine("[REPO] ❌ UserId claim is missing!");
                    throw new Exception("Không tìm thấy UserId trong token");
                }

                var user = new Users
                {
                    UserId = long.Parse(userIdClaim),
                    Email = emailClaim ?? string.Empty,
                    Username = usernameClaim ?? string.Empty,
                    Role = roleClaim ?? string.Empty
                };

                Console.WriteLine($"[REPO] ✅ User decoded successfully: {user.Username}");
                return user;
            }
            catch (SecurityTokenExpiredException ex)
            {
                Console.WriteLine($"[REPO] ❌ Token expired: {ex.Message}");
                throw new Exception("Token đã hết hạn", ex);
            }
            catch (SecurityTokenInvalidSignatureException ex)
            {
                Console.WriteLine($"[REPO] ❌ Invalid signature: {ex.Message}");
                throw new Exception("Chữ ký token không hợp lệ", ex);
            }
            catch (SecurityTokenInvalidIssuerException ex)
            {
                Console.WriteLine($"[REPO] ❌ Invalid issuer: {ex.Message}");
                Console.WriteLine($"[REPO] Expected: {_configuration["Jwt:Issuer"]}");
                throw new Exception("Issuer không hợp lệ", ex);
            }
            catch (SecurityTokenInvalidAudienceException ex)
            {
                Console.WriteLine($"[REPO] ❌ Invalid audience: {ex.Message}");
                Console.WriteLine($"[REPO] Expected: {_configuration["Jwt:Audience"]}");
                throw new Exception("Audience không hợp lệ", ex);
            }
            catch (Exception ex)
            {
                // Log lỗi chi tiết
                Console.WriteLine($"[REPO] ❌ Token decode error: {ex.GetType().Name}");
                Console.WriteLine($"[REPO] Error message: {ex.Message}");
                Console.WriteLine($"[REPO] Stack trace: {ex.StackTrace}");
                if (ex.InnerException != null)
                {
                    Console.WriteLine($"[REPO] Inner exception: {ex.InnerException.Message}");
                }
                throw new Exception("Token không hợp lệ hoặc đã hết hạn", ex);
            }
        }
    }
}
